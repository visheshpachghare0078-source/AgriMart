const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 8000);
const defaultGeminiModel = "gemini-3.8-flash";
const defaultGeminiTimeoutMs = 20_000;
const maxBodyBytes = 16 * 1024;
const maxMessageLength = 2000;
const requestsPerMinute = 20;
const requestCounts = new Map();

function sanitizeErrorMessage(message) {
  if (typeof message !== "string") return "";
  return message
    .replace(/AIza[0-9A-Za-z_-]{10,}/g, "[redacted]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 200);
}

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp"
};

function sendJson(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(body));
}

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (requestCounts.get(ip) || []).filter((time) => now - time < 60_000);
  if (recent.length >= requestsPerMinute) {
    requestCounts.set(ip, recent);
    return true;
  }
  recent.push(now);
  requestCounts.set(ip, recent);
  return false;
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let body = "";
    let tooLarge = false;

    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      size += Buffer.byteLength(chunk);
      if (size > maxBodyBytes) {
        tooLarge = true;
      } else {
        body += chunk;
      }
    });
    request.on("end", () => {
      if (tooLarge) {
        reject(Object.assign(new Error("Request body is too large"), { status: 413 }));
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(Object.assign(new Error("Request body must be valid JSON"), { status: 400 }));
      }
    });
    request.on("error", reject);
  });
}

function validateChat(payload) {
  const languages = {
    en: "English",
    hi: "Hindi",
    mr: "Marathi"
  };
  if (!payload || !Array.isArray(payload.messages) || !languages[payload.language]) {
    return null;
  }

  const messages = payload.messages.slice(-12);
  if (!messages.length || messages.some((message) => (
    !message
    || !["user", "assistant"].includes(message.role)
    || typeof message.content !== "string"
    || !message.content.trim()
    || message.content.length > maxMessageLength
  ))) {
    return null;
  }
  if (messages[messages.length - 1].role !== "user") {
    return null;
  }

  return { language: languages[payload.language], messages };
}

async function handleChat(request, response, options = {}) {
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const env = options.env || process.env;
  const logger = options.logger || console;
  const geminiModel = env.GEMINI_MODEL || defaultGeminiModel;
  const geminiTimeoutMs = Number(env.GEMINI_TIMEOUT_MS || defaultGeminiTimeoutMs);

  if (request.method !== "POST") {
    sendJson(response, 405, { error: "method_not_allowed" });
    return;
  }
  if (isRateLimited(request.socket.remoteAddress || "unknown")) {
    sendJson(response, 429, { error: "rate_limited" });
    return;
  }
  if (!env.GEMINI_API_KEY) {
    logger.warn("Chat request rejected: GEMINI_API_KEY is not configured.");
    sendJson(response, 503, { error: "chat_not_configured" });
    return;
  }

  let payload;
  try {
    payload = await readJson(request);
  } catch (error) {
    sendJson(response, error.status || 400, { error: "invalid_request" });
    return;
  }

  const chat = validateChat(payload);
  if (!chat) {
    sendJson(response, 400, { error: "invalid_request" });
    return;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), geminiTimeoutMs);

  try {
    const instructions = [
      `You are AgriMart's agriculture information assistant. Reply in ${chat.language}.`,
      "Give practical, general agriculture information and be concise.",
      "Do not invent AgriMart prices, stock, sellers, government scheme rules, deadlines, or official URLs.",
      "For pesticide, fertilizer, veterinary, and other regulated or safety-sensitive advice, recommend following the product label and consulting a qualified local agricultural or veterinary professional.",
      "Make uncertainty clear. You are not a government authority, supplier, or substitute for local expert advice."
    ].join(" ");
    const contents = chat.messages.reduce((result, message) => {
      const role = message.role === "assistant" ? "model" : "user";
      const previous = result[result.length - 1];
      if (previous?.role === role) {
        previous.parts[0].text += `\n${message.content}`;
      } else {
        result.push({ role, parts: [{ text: message.content }] });
      }
      return result;
    }, []);

    const apiResponse = await fetchImpl(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(geminiModel)}:generateContent`,
      {
        method: "POST",
        headers: {
          "x-goog-api-key": env.GEMINI_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: instructions }] },
          contents,
          generationConfig: {
            maxOutputTokens: 1024,
            thinkingConfig: { thinkingLevel: "LOW" }
          }
        }),
        signal: controller.signal
      }
    );

    if (!apiResponse.ok) {
      let providerStatus = "";
      let providerCode = apiResponse.status;
      let providerMessage = "";
      try {
        const errorBody = await apiResponse.json();
        providerStatus = typeof errorBody?.error?.status === "string" ? errorBody.error.status : "";
        if (errorBody?.error?.code !== undefined) providerCode = errorBody.error.code;
        providerMessage = sanitizeErrorMessage(errorBody?.error?.message);
      } catch {
        // Response body was not JSON; log HTTP status only.
      }
      logger.error("Gemini API request failed:", {
        model: geminiModel,
        httpStatus: apiResponse.status,
        providerCode,
        providerStatus: providerStatus || undefined,
        providerMessage: providerMessage || undefined
      });
      sendJson(response, 502, { error: "chat_provider_error" });
      return;
    }

    const result = await apiResponse.json();
    const candidate = result.candidates?.[0];
    const answer = (candidate?.content?.parts || [])
      .filter((part) => typeof part.text === "string" && !part.thought)
      .map((part) => part.text)
      .join("")
      .trim();

    if (!answer) {
      logger.error("Gemini API returned empty answer:", {
        model: geminiModel,
        finishReason: candidate?.finishReason,
        blockReason: result.promptFeedback?.blockReason,
        candidateCount: Array.isArray(result.candidates) ? result.candidates.length : 0,
        thoughtsTokenCount: result.usageMetadata?.thoughtsTokenCount,
        candidatesTokenCount: result.usageMetadata?.candidatesTokenCount
      });
      sendJson(response, 502, { error: "empty_chat_response" });
      return;
    }
    sendJson(response, 200, { answer });
  } catch (error) {
    if (error?.name === "AbortError" || error?.name === "TimeoutError") {
      logger.error(`Gemini API request timed out after ${geminiTimeoutMs}ms (model: ${geminiModel})`);
      sendJson(response, 504, { error: "chat_provider_timeout" });
      return;
    }
    logger.error("Gemini API request could not be completed:", {
      model: geminiModel,
      name: error?.name,
      message: sanitizeErrorMessage(error?.message)
    });
    sendJson(response, 502, { error: "chat_provider_unavailable" });
  } finally {
    clearTimeout(timeoutId);
  }
}

function serveStatic(urlPath, response) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPath);
  } catch {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }

  const requestedPath = decodedPath === "/" ? "/index.html" : decodedPath;
  const filePath = path.resolve(root, `.${requestedPath}`);
  if (!filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.stat(filePath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    });
    fs.createReadStream(filePath).pipe(response);
  });
}

function createServer(options = {}) {
  return http.createServer((request, response) => {
    const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
    if (url.pathname === "/api/chat") {
      handleChat(request, response, options);
      return;
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" });
      response.end("Method not allowed");
      return;
    }
    serveStatic(url.pathname, response);
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(port, host, () => {
    const configuredModel = process.env.GEMINI_MODEL || defaultGeminiModel;
    console.log(
      `AgriMart is running at http://${host}:${port} (Gemini model: ${configuredModel}, key configured: ${Boolean(process.env.GEMINI_API_KEY)})`
    );
  });
}

module.exports = { createServer, handleChat };
