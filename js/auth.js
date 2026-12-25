(() => {
  const storageKeys = {
    farmProfile: "agrimart-farm-profile",
    wishlist: "agrimart-wishlist",
    cart: "agrimart-cart",
    orders: "agrimart-orders"
  };
  const pendingSyncKeyPrefix = "agrimart-account-sync-pending-";
  const client = window.AgriMartBackend?.client;
  const hydrationJobs = new Map();
  let user = null;
  let hydratedUserId = null;
  let writeQueue = Promise.resolve();
  let localRevision = 0;
  let syncState = { status: "local" };

  function pendingSyncKey(userId) {
    return `${pendingSyncKeyPrefix}${userId}`;
  }

  function publishSyncState(status) {
    syncState = { status };
    document.dispatchEvent(new CustomEvent("agrimart:cloud-sync-status", {
      detail: syncState
    }));
  }

  function readStoredValue(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      console.error(`Could not read local account data (${key}).`, error);
      return fallback;
    }
  }

  function readLocalState() {
    const wishlist = readStoredValue(storageKeys.wishlist, []);
    const cart = readStoredValue(storageKeys.cart, []);
    const demoOrders = readStoredValue(storageKeys.orders, []);
    const farmProfile = readStoredValue(storageKeys.farmProfile, null);
    return {
      farm_profile: farmProfile && typeof farmProfile === "object" && !Array.isArray(farmProfile)
        ? farmProfile
        : null,
      wishlist: Array.isArray(wishlist) ? wishlist : [],
      cart: Array.isArray(cart) ? cart : [],
      demo_orders: Array.isArray(demoOrders) ? demoOrders : []
    };
  }

  function writeLocalState(state) {
    const values = [
      [storageKeys.farmProfile, state.farm_profile],
      [storageKeys.wishlist, state.wishlist],
      [storageKeys.cart, state.cart],
      [storageKeys.orders, state.demo_orders]
    ];
    for (const [key, value] of values) {
      if (value === null && key === storageKeys.farmProfile) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, JSON.stringify(value));
      }
    }
    window.AgriMart?.updateHeaderCounts();
    document.dispatchEvent(new CustomEvent("agrimart:account-data-loaded"));
  }

  function clearLocalAccountState(userId = user?.id) {
    Object.values(storageKeys).forEach((key) => localStorage.removeItem(key));
    if (userId) localStorage.removeItem(pendingSyncKey(userId));
    window.AgriMart?.updateHeaderCounts();
    document.dispatchEvent(new CustomEvent("agrimart:account-data-loaded"));
  }

  async function saveState(userId, state) {
    const { error } = await client
      .from("user_app_state")
      .upsert({
        user_id: userId,
        ...state,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
    if (error) throw error;
  }

  async function hydrateUser(authUser) {
    if (!client) throw new Error("Supabase authentication is unavailable.");
    if (hydratedUserId === authUser.id) return;
    if (hydrationJobs.has(authUser.id)) return hydrationJobs.get(authUser.id);

    if (hydratedUserId && hydratedUserId !== authUser.id) clearLocalAccountState();
    user = authUser;
    publishSyncState("loading");
    const job = (async () => {
      const { data, error } = await client
        .from("user_app_state")
        .select("farm_profile, wishlist, cart, demo_orders")
        .eq("user_id", authUser.id)
        .maybeSingle();
      if (error) throw error;

      if (data && localStorage.getItem(pendingSyncKey(authUser.id)) === "1") {
        await saveState(authUser.id, readLocalState());
        localStorage.removeItem(pendingSyncKey(authUser.id));
      } else if (data) {
        writeLocalState({
          farm_profile: data.farm_profile,
          wishlist: Array.isArray(data.wishlist) ? data.wishlist : [],
          cart: Array.isArray(data.cart) ? data.cart : [],
          demo_orders: Array.isArray(data.demo_orders) ? data.demo_orders : []
        });
      } else {
        await saveState(authUser.id, readLocalState());
      }

      hydratedUserId = authUser.id;
      localStorage.removeItem(pendingSyncKey(authUser.id));
      publishSyncState("saved");
      document.dispatchEvent(new CustomEvent("agrimart:auth-state-changed"));
    })();

    hydrationJobs.set(authUser.id, job);
    try {
      await job;
    } catch (error) {
      user = authUser;
      publishSyncState("error");
      throw error;
    } finally {
      hydrationJobs.delete(authUser.id);
    }
  }

  async function syncNow() {
    if (!user) throw new Error("Sign in before syncing account data.");
    if (hydratedUserId !== user.id) await hydrateUser(user);
    const userId = user.id;
    const revision = localRevision;
    const state = readLocalState();
    publishSyncState("saving");
    const operation = writeQueue.catch(() => {}).then(() => saveState(userId, state));
    writeQueue = operation;
    return operation.then(() => {
      if (revision === localRevision) {
        localStorage.removeItem(pendingSyncKey(userId));
        publishSyncState("saved");
      }
    }).catch((error) => {
      console.error("Could not sync AgriMart account data to Supabase.", error);
      publishSyncState("error");
      throw error;
    });
  }

  function scheduleDataSync() {
    if (!user || hydratedUserId !== user.id) return;
    localRevision += 1;
    localStorage.setItem(pendingSyncKey(user.id), "1");
    publishSyncState("pending");
    syncNow().catch(() => {});
  }

  async function flushPendingSync() {
    await writeQueue;
  }

  async function restoreSession() {
    if (!client) {
      publishSyncState("unavailable");
      throw new Error("Supabase client library did not load. Check the network and refresh.");
    }

    client.auth.onAuthStateChange((event, session) => {
      window.setTimeout(() => {
        if (event === "SIGNED_OUT") {
          const userId = user?.id;
          user = null;
          hydratedUserId = null;
          clearLocalAccountState(userId);
          publishSyncState("local");
          document.dispatchEvent(new CustomEvent("agrimart:auth-state-changed"));
        } else if (event !== "INITIAL_SESSION" && session?.user) {
          hydrateUser(session.user).catch((error) => {
            console.error("Could not load signed-in AgriMart account data.", error);
          });
        }
      }, 0);
    });

    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    if (data.session?.user) await hydrateUser(data.session.user);
    else publishSyncState("local");
  }

  async function signUp(email, password) {
    if (!client) throw new Error("Supabase authentication is unavailable.");
    const emailRedirectTo = new URL("pages/account.html", window.location.origin).href;
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: { emailRedirectTo }
    });
    if (error) throw error;
    if (data.session?.user) await hydrateUser(data.session.user);
    return data;
  }

  async function signIn(email, password) {
    if (!client) throw new Error("Supabase authentication is unavailable.");
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    if (data.session?.user) await hydrateUser(data.session.user);
    return data;
  }

  async function signOut() {
    if (!client) throw new Error("Supabase authentication is unavailable.");
    await flushPendingSync();
    const { error } = await client.auth.signOut();
    if (error) throw error;
    const userId = user?.id;
    user = null;
    hydratedUserId = null;
    clearLocalAccountState(userId);
    publishSyncState("local");
    document.dispatchEvent(new CustomEvent("agrimart:auth-state-changed"));
  }

  const ready = restoreSession().catch((error) => {
    console.error("Could not restore the AgriMart Supabase session.", error);
    publishSyncState("error");
  });

  window.AgriMartAuth = {
    getSyncState: () => ({ ...syncState }),
    getUser: () => user,
    ready,
    scheduleDataSync,
    signIn,
    signOut,
    signUp,
    syncNow
  };

  const catalogReady = window.AgriMartBackend.ready;
  window.AgriMartBackend.ready = Promise.all([catalogReady, ready]).then(([catalog]) => catalog);
})();
