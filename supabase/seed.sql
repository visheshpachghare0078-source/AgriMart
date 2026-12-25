insert into public.categories (id, name, icon, image, sort_order) values
  ('seeds', 'Seeds', '🌾', 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80', 0),
  ('fertilizers', 'Fertilizers & Nutrition', '🌿', 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=900&q=80', 1),
  ('crop-protection', 'Crop Protection', '🛡️', 'https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=900&q=80', 2),
  ('machinery', 'Agricultural Machinery', '🚜', 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80', 3),
  ('irrigation', 'Irrigation Systems', '💧', 'https://images.unsplash.com/photo-1743706017581-5bc067dde7c3?auto=format&fit=crop&w=900&q=80', 4),
  ('tools', 'Farming Tools', '🧤', 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80', 5),
  ('farm-supplies', 'Farm Supplies & Accessories', '🧺', 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80', 6),
  ('exotic-specialty-farming', 'Exotic & Specialty Farming Products', '🪴', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80', 7),
  ('animal-husbandry', 'Animal Husbandry & Dairy', '🐄', 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=900&q=80', 8),
  ('soil-testing', 'Soil Testing & Agricultural Instruments', '🧪', 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=900&q=80', 9),
  ('smart-farming', 'Smart Farming', '📡', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80', 10)
on conflict (id) do nothing;

insert into public.companies (id, name, mark, region, specialty, since, about) values
  ('green-sprout', 'Green Sprout Co.', 'GS', 'Maharashtra', 'Vegetable & hybrid seeds', '2016', 'Sample marketplace supplier focusing on vegetable and cotton seed packets for kitchen gardens and commercial plots.'),
  ('meadowland-seeds', 'Meadowland Seeds', 'MS', 'Punjab', 'Cereal & maize seeds', '2012', 'Sample marketplace supplier offering field crop seeds selected for uniform germination and seasonal sowing windows.'),
  ('earthwise-organics', 'Earthwise Organics', 'EO', 'Karnataka', 'Organic compost & bio-inputs', '2018', 'Sample marketplace supplier specializing in compost blends and bio-based soil care inputs.'),
  ('harvest-helper', 'Harvest Helper', 'HH', 'Gujarat', 'Balanced NPK & micronutrients', '2015', 'Sample marketplace supplier listing everyday crop nutrition mixes and liquid micronutrient blends.'),
  ('field-and-fork', 'Field & Fork', 'FF', 'Tamil Nadu', 'Hand tools & pruning gear', '2017', 'Sample marketplace supplier focused on durable hand tools and pruning shears for daily farm maintenance.'),
  ('aquaroot-supply', 'AquaRoot Supply', 'AR', 'Rajasthan', 'Drip & sprinkler irrigation', '2014', 'Sample marketplace supplier offering drip starter kits, hose nozzles, and rotating sprinklers for efficient watering.'),
  ('happy-herd-goods', 'Happy Herd Goods', 'HH', 'Haryana', 'Livestock nutrition & barn care', '2019', 'Sample marketplace supplier providing mineral supplements and grooming supplies for animal husbandry.'),
  ('terra-tools', 'Terra Tools', 'TT', 'Madhya Pradesh', 'Sprayers & compact machinery', '2013', 'Sample marketplace supplier listing manual sprayers and compact seed drills for small and medium farms.'),
  ('agriwise-tech', 'Agriwise Tech', 'AT', 'Telangana', 'Soil testing & smart sensors', '2020', 'Sample marketplace supplier developing field monitoring tools such as pH meters and wireless moisture sensors.'),
  ('cropguard', 'CropGuard', 'CG', 'Andhra Pradesh', 'Neem & bio crop protection', '2016', 'Sample marketplace supplier focused on botanical crop care concentrates for integrated pest routines.'),
  ('sunfield-supply', 'Sunfield Supply', 'SS', 'Uttar Pradesh', 'Mulching & nursery supplies', '2018', 'Sample marketplace supplier offering UV-resistant mulch sheets and reusable seedling trays.')
on conflict (id) do nothing;

insert into public.products (
  id, name, category_id, subcategory_id, company_id, price, original_price,
  crop_ids, rating, review_count, stock, is_new, is_best_seller
) values
  ('heritage-tomato-seeds', 'Heritage Tomato Seeds', 'seeds', 'tomato', 'green-sprout', 249, 299, array['tomato','vegetables'], 4.7, 128, 42, false, true),
  ('golden-harvest-wheat', 'Golden Harvest Wheat Seeds', 'seeds', 'cereal-seeds', 'meadowland-seeds', 560, 620, array['wheat'], 4.8, 96, 85, false, true),
  ('hybrid-maize-seeds', 'Hybrid Maize Seeds', 'seeds', 'hybrid-seeds', 'meadowland-seeds', 720, 840, array['maize'], 4.6, 73, 54, true, true),
  ('organic-compost-blend', 'Organic Compost Blend', 'fertilizers', 'compost', 'earthwise-organics', 399, 450, array['vegetables','tomato'], 4.9, 211, 30, false, true),
  ('balanced-crop-nutrients', 'Balanced NPK Crop Nutrients', 'fertilizers', 'npk-fertilizers', 'harvest-helper', 675, 760, array['wheat','rice','maize'], 4.5, 64, 26, false, true),
  ('bio-growth-tonic', 'Bio-Growth Soil Tonic', 'fertilizers', 'biofertilizers', 'earthwise-organics', 345, 399, array['vegetables','tomato'], 4.4, 38, 19, true, false),
  ('neem-crop-care', 'Neem Crop Care Concentrate', 'crop-protection', 'biopesticides', 'cropguard', 285, 330, array['cotton','vegetables'], 4.3, 51, 33, false, false),
  ('field-spray-pump', 'FieldPro Manual Sprayer', 'machinery', 'sprayers-manual', 'terra-tools', 1890, 2190, array['cotton','vegetables'], 4.6, 89, 14, true, true),
  ('drip-irrigation-kit', 'Drip Irrigation Starter Kit', 'irrigation', 'drip-irrigation-kits', 'aquaroot-supply', 1299, 1499, array['tomato','vegetables'], 4.7, 117, 23, false, true),
  ('farm-hose-nozzle', 'Adjustable Farm Hose Nozzle', 'irrigation', 'micro-pipe-fittings', 'aquaroot-supply', 325, 390, array['vegetables'], 4.2, 44, 56, false, false),
  ('field-hand-tool-set', 'Field Hand Tool Set', 'tools', 'digging-hand-cultivators', 'field-and-fork', 890, 1050, array['vegetables','tomato'], 4.8, 142, 18, false, true),
  ('stainless-pruning-shears', 'Stainless Pruning Shears', 'tools', 'pruning-bypass-pruners', 'field-and-fork', 475, 540, array['tomato','vegetables'], 4.5, 67, 31, false, false),
  ('mulch-sheet-roll', 'UV-Resistant Mulch Sheet', 'farm-supplies', 'mulch-white-black-film', 'sunfield-supply', 1150, 1320, array['tomato','vegetables'], 4.4, 52, 20, true, false),
  ('nursery-tray-set', 'Reusable Nursery Tray Set', 'farm-supplies', 'nursery-seedling-trays', 'sunfield-supply', 240, 295, array['vegetables'], 4.3, 35, 48, false, false),
  ('livestock-mineral-mix', 'Livestock Mineral Mix', 'animal-husbandry', 'animal-cattle-mineral-mixtures', 'happy-herd-goods', 740, 820, array[]::text[], 4.6, 81, 25, false, true),
  ('barn-care-brush', 'Everyday Barn Care Brush', 'animal-husbandry', 'handling-cattle-brushes', 'happy-herd-goods', 290, 340, array[]::text[], 4.4, 29, 37, false, false),
  ('soil-ph-meter', 'Pocket Soil pH Meter', 'soil-testing', 'soil-ph-meter', 'agriwise-tech', 980, 1190, array['wheat','rice','tomato'], 4.5, 43, 16, true, false),
  ('smart-field-sensor', 'Smart Field Moisture Sensor', 'smart-farming', 'smart-sensors', 'agriwise-tech', 2490, 2890, array['cotton','sugarcane'], 4.2, 22, 8, true, false),
  ('compact-seed-drill', 'Compact Seed Drill', 'machinery', 'sowing-seed-drills', 'terra-tools', 8650, 9400, array['wheat','rice'], 4.3, 19, 5, true, false),
  ('sprinkler-head-set', 'Rotating Sprinkler Head Set', 'irrigation', 'sprinkler-rotating', 'aquaroot-supply', 640, 760, array['wheat','vegetables'], 4.4, 47, 28, false, false),
  ('cotton-hybrid-seeds', 'Cotton Hybrid Seeds', 'seeds', 'hybrid-seeds', 'green-sprout', 880, 990, array['cotton'], 4.6, 57, 22, true, false),
  ('vegetable-seed-collection', 'Seasonal Vegetable Seed Collection', 'seeds', 'vegetable-seeds', 'green-sprout', 520, 640, array['tomato','vegetables'], 4.7, 103, 61, false, true),
  ('liquid-micronutrient-mix', 'Liquid Micronutrient Mix', 'fertilizers', 'multi-micronutrient-mixtures', 'harvest-helper', 430, 510, array['rice','wheat'], 4.1, 31, 17, false, false)
on conflict (id) do nothing;

insert into public.schemes (
  id, name, category, category_name, summary, eligible_audience, country,
  location, states, application_url, source_url, last_verified
) values
  ('pm-kisan', 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)', 'farmer-support', 'Farmer Support', 'Central Sector scheme providing income support to eligible landholding farmer families through direct bank transfer.', 'Landholding farmer families; exclusion categories and verification requirements apply.', 'India', 'India — implementation and verification may involve State or Union Territory authorities', array[]::text[], 'https://pmkisan.gov.in/', 'https://agriwelfare.gov.in/offerings/schemes-services/pm-kisan', '2026-12-25'),
  ('pmfby', 'Pradhan Mantri Fasal Bima Yojana (PMFBY)', 'crop-insurance', 'Crop Insurance', 'A Government-sponsored crop insurance scheme that provides a common platform for farmers and participating insurance stakeholders.', 'Eligible farmers for notified crops and seasons; final terms vary by State and crop.', 'India', 'India — State-wise implementation and crop notifications apply', array[]::text[], 'https://www.pmfby.gov.in/', 'https://www.pmfby.gov.in/', '2026-12-25'),
  ('pm-kusum', 'PM-KUSUM', 'irrigation', 'Irrigation', 'National solar-pump and farm solarization scheme for the de-dieselisation of the farm sector.', 'Farmers applying through designated State implementing departments; component and terms vary.', 'India', 'India — implemented through State Government departments', array[]::text[], 'https://pmkusum.mnre.gov.in/', 'https://pmkusum.mnre.gov.in/landing.htm', '2026-12-25'),
  ('smam', 'Sub-Mission on Agricultural Mechanization (SMAM)', 'farm-machinery', 'Farm Machinery', 'Provides official information on agricultural machinery assistance, including individual ownership and custom-hiring components.', 'Eligible farmers and institutions; individual benefit conditions are defined in State implementation guidelines.', 'India', 'India — State annual action plans and implementing rules apply', array[]::text[], 'https://agrimachinery.nic.in/', 'https://agrimachinery.nic.in/Files/Guidelines/SMAM_2026.pdf', '2026-12-25'),
  ('soil-health-card', 'Soil Health Card', 'organic-farming', 'Organic & Soil Health', 'Official digital service for soil and nutrient information managed through State Agricultural Departments.', 'Farmers participating through State or district soil-testing services.', 'India', 'India — data and testing services are managed by State Agricultural Departments', array[]::text[], 'https://www.soilhealth.dac.gov.in/soilhealthcard', 'https://soilhealth.dac.gov.in/', '2026-12-25'),
  ('pmksy', 'Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)', 'irrigation', 'Irrigation', 'National programme focused on expanding irrigation coverage and improving water-use efficiency.', 'Eligible farmers through State implementing authorities; component-level eligibility is unavailable here.', 'India', 'India — component implementation and State rules apply', array[]::text[], 'https://www.pmksy.gov.in/', 'https://pmksy.mowr.gov.in/', '2026-12-25')
on conflict (id) do nothing;
