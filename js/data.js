// Catalog data is kept separate from page markup so products and categories are easy to update.
window.AGRIMART_CATEGORIES = [
  {
    id: "seeds",
    name: "Seeds",
    icon: "🌾",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      {
        id: "cereal-seeds",
        name: "Cereal Seeds",
        items: [
          { id: "wheat-seeds", name: "Wheat" },
          { id: "rice-seeds", name: "Rice" },
          { id: "maize-seeds", name: "Maize" },
          { id: "barley-seeds", name: "Barley" },
          { id: "sorghum-seeds", name: "Sorghum" },
          { id: "millet-seeds", name: "Millet" },
          { id: "pearl-millet-seeds", name: "Pearl Millet (Bajra)" },
          { id: "finger-millet-seeds", name: "Finger Millet (Ragi)" },
          { id: "foxtail-millet-seeds", name: "Foxtail Millet" },
          { id: "proso-millet-seeds", name: "Proso Millet" },
          { id: "oats-seeds", name: "Oats" }
        ]
      },
      {
        id: "vegetable-seeds",
        name: "Vegetable Crop Seeds",
        items: [
          { id: "tomato", name: "Tomato" },
          { id: "brinjal", name: "Brinjal" },
          { id: "chilli", name: "Chilli" },
          { id: "capsicum", name: "Capsicum" },
          { id: "potato-planting-tubers", name: "Potato (planting tubers)" },
          { id: "cucumber", name: "Cucumber" },
          { id: "bottle-gourd", name: "Bottle Gourd" },
          { id: "bitter-gourd", name: "Bitter Gourd" },
          { id: "ridge-gourd", name: "Ridge Gourd" },
          { id: "sponge-gourd", name: "Sponge Gourd" },
          { id: "pumpkin", name: "Pumpkin" },
          { id: "ash-gourd", name: "Ash Gourd" },
          { id: "watermelon", name: "Watermelon" },
          { id: "muskmelon", name: "Muskmelon" },
          { id: "snake-gourd", name: "Snake Gourd" },
          { id: "pointed-gourd", name: "Pointed Gourd" },
          { id: "cabbage", name: "Cabbage" },
          { id: "cauliflower", name: "Cauliflower" },
          { id: "broccoli", name: "Broccoli" },
          { id: "knol-khol", name: "Knol-Khol" },
          { id: "vegetable-brussels-sprouts", name: "Brussels Sprouts" },
          { id: "vegetable-kale", name: "Kale" },
          { id: "carrot", name: "Carrot" },
          { id: "radish", name: "Radish" },
          { id: "turnip", name: "Turnip" },
          { id: "beetroot", name: "Beetroot" },
          { id: "sweet-potato-planting-material", name: "Sweet Potato (planting material)" },
          { id: "onion", name: "Onion" },
          { id: "garlic-planting-cloves", name: "Garlic (planting cloves)" },
          { id: "leek", name: "Leek" },
          { id: "spinach", name: "Spinach" },
          { id: "amaranthus", name: "Amaranthus" },
          { id: "fenugreek", name: "Fenugreek" },
          { id: "coriander", name: "Coriander" },
          { id: "vegetable-lettuce", name: "Lettuce" },
          { id: "vegetable-celery", name: "Celery" },
          { id: "swiss-chard", name: "Swiss Chard" },
          { id: "mustard-greens", name: "Mustard Greens" },
          { id: "okra-bhendi", name: "Okra (Bhendi)" },
          { id: "french-bean", name: "French Bean" },
          { id: "cowpea", name: "Cowpea" },
          { id: "peas", name: "Peas" },
          { id: "cluster-bean-guar", name: "Cluster Bean (Guar)" },
          { id: "drumstick", name: "Drumstick" },
          { id: "sweet-corn", name: "Sweet Corn" },
          { id: "baby-corn", name: "Baby Corn" },
          { id: "asparagus", name: "Asparagus" }
        ]
      },
      {
        id: "fruit-seeds",
        name: "Fruit Crop Seeds & Planting Material",
        items: [
          { id: "fruit-papaya", name: "Papaya" },
          { id: "fruit-watermelon", name: "Watermelon" },
          { id: "fruit-muskmelon", name: "Muskmelon" },
          { id: "fruit-strawberry", name: "Strawberry" },
          { id: "fruit-dragon-fruit", name: "Dragon Fruit" },
          { id: "fruit-passion-fruit", name: "Passion Fruit" },
          { id: "fruit-kiwi", name: "Kiwi" },
          { id: "fruit-avocado", name: "Avocado" },
          { id: "fruit-pomegranate", name: "Pomegranate" },
          { id: "fruit-guava", name: "Guava" },
          { id: "fruit-mango", name: "Mango" },
          { id: "fruit-citrus", name: "Citrus (Orange, Lemon, Sweet Lime)" },
          { id: "fruit-custard-apple", name: "Custard Apple" },
          { id: "fruit-sapota", name: "Sapota" },
          { id: "fruit-grapes", name: "Grapes" },
          { id: "fruit-fig", name: "Fig" },
          { id: "fruit-jackfruit", name: "Jackfruit" },
          { id: "fruit-litchi", name: "Litchi" },
          { id: "fruit-ber", name: "Ber" },
          { id: "fruit-jamun", name: "Jamun" },
          { id: "fruit-coconut", name: "Coconut" },
          { id: "fruit-arecanut", name: "Arecanut" },
          { id: "fruit-banana", name: "Banana" }
        ]
      },
      {
        id: "spice-crop-seeds",
        name: "Spice Crop Seeds",
        items: [
          { id: "spice-coriander", name: "Coriander" },
          { id: "spice-cumin", name: "Cumin" },
          { id: "spice-fennel", name: "Fennel" },
          { id: "spice-fenugreek", name: "Fenugreek" },
          { id: "spice-mustard", name: "Mustard" },
          { id: "spice-dill", name: "Dill" },
          { id: "spice-ajwain", name: "Ajwain" },
          { id: "spice-nigella-kalonji", name: "Nigella (Kalonji)" },
          { id: "spice-carom", name: "Carom" },
          { id: "spice-black-pepper-planting-material", name: "Black Pepper (planting material)" },
          { id: "spice-cardamom-planting-material", name: "Cardamom (planting material)" },
          { id: "spice-turmeric-rhizomes", name: "Turmeric (rhizomes)" },
          { id: "spice-ginger-rhizomes", name: "Ginger (rhizomes)" },
          { id: "spice-garlic", name: "Garlic" },
          { id: "spice-onion", name: "Onion" },
          { id: "spice-chilli", name: "Chilli" },
          { id: "spice-saffron-corms", name: "Saffron (corms)" }
        ]
      },
      {
        id: "flower-crop-seeds",
        name: "Flower Crop Seeds",
        items: [
          { id: "flower-marigold", name: "Marigold" },
          { id: "flower-rose", name: "Rose" },
          { id: "flower-sunflower", name: "Sunflower" },
          { id: "flower-zinnia", name: "Zinnia" },
          { id: "flower-aster", name: "Aster" },
          { id: "flower-cosmos", name: "Cosmos" },
          { id: "flower-petunia", name: "Petunia" },
          { id: "flower-pansy", name: "Pansy" },
          { id: "flower-dianthus", name: "Dianthus" },
          { id: "flower-calendula", name: "Calendula" },
          { id: "flower-chrysanthemum", name: "Chrysanthemum" },
          { id: "flower-gerbera", name: "Gerbera" },
          { id: "flower-carnation", name: "Carnation" },
          { id: "flower-portulaca", name: "Portulaca" },
          { id: "flower-balsam", name: "Balsam" },
          { id: "flower-phlox", name: "Phlox" },
          { id: "flower-gaillardia", name: "Gaillardia" },
          { id: "flower-gomphrena", name: "Gomphrena" },
          { id: "flower-antirrhinum", name: "Antirrhinum" },
          { id: "flower-celosia", name: "Celosia" },
          { id: "flower-hollyhock", name: "Hollyhock" },
          { id: "flower-sweet-pea", name: "Sweet Pea" }
        ]
      },
      { id: "hybrid-seeds", name: "Hybrid Seeds" },
      { id: "pulse-seeds", name: "Pulse Seeds" },
      { id: "oilseed-seeds", name: "Oilseed Seeds" },
      { id: "fodder-seeds", name: "Fodder Seeds" }
    ]
  },
  {
    id: "fertilizers",
    name: "Fertilizers & Nutrition",
    icon: "🌿",
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      {
        id: "organic-fertilizers",
        name: "Organic Fertilizers",
        items: [
          { id: "vermicompost", name: "Vermicompost" },
          { id: "farm-yard-manure", name: "Farm Yard Manure (FYM)" },
          { id: "compost", name: "Compost" },
          { id: "neem-cake", name: "Neem Cake" },
          { id: "bone-meal", name: "Bone Meal" },
          { id: "blood-meal", name: "Blood Meal" },
          { id: "organic-manure", name: "Organic Manure" },
          { id: "city-compost", name: "City Compost" }
        ]
      },
      {
        id: "chemical-fertilizers",
        name: "Chemical Fertilizers",
        items: [
          { id: "urea", name: "Urea" },
          { id: "dap", name: "DAP (Di-Ammonium Phosphate)" },
          { id: "mop", name: "MOP (Muriate of Potash)" },
          { id: "ssp", name: "SSP (Single Super Phosphate)" },
          { id: "npk-complex-fertilizers", name: "NPK Complex Fertilizers" },
          { id: "ammonium-sulphate", name: "Ammonium Sulphate" },
          { id: "calcium-ammonium-nitrate", name: "Calcium Ammonium Nitrate (CAN)" }
        ]
      },
      {
        id: "water-soluble-fertilizers",
        name: "Water Soluble Fertilizers",
        items: [
          { id: "water-soluble-19-19-19", name: "19:19:19" },
          { id: "water-soluble-12-61-00", name: "12:61:00" },
          { id: "water-soluble-13-00-45", name: "13:00:45" },
          { id: "water-soluble-00-52-34", name: "00:52:34" },
          { id: "water-soluble-00-00-50", name: "00:00:50" },
          { id: "multi-nutrient-water-soluble", name: "Multi-nutrient Water Soluble Fertilizers" },
          { id: "specialty-fertilizer-mixtures", name: "Specialty Fertilizer Mixtures" }
        ]
      },
      {
        id: "biofertilizers",
        name: "Biofertilizers",
        items: [
          { id: "rhizobium", name: "Rhizobium" },
          { id: "azotobacter", name: "Azotobacter" },
          { id: "azospirillum", name: "Azospirillum" },
          { id: "phosphate-solubilizing-bacteria", name: "Phosphate Solubilizing Bacteria (PSB)" },
          { id: "potash-mobilizing-bacteria", name: "Potash Mobilizing Bacteria (KMB)" },
          { id: "zinc-solubilizing-bacteria", name: "Zinc Solubilizing Bacteria (ZSB)" },
          { id: "mycorrhiza-vam", name: "Mycorrhiza (VAM)" },
          { id: "consortia-biofertilizers", name: "Consortia Biofertilizers" }
        ]
      },
      {
        id: "micronutrients",
        name: "Micronutrient Fertilizers",
        items: [
          { id: "zinc-sulphate", name: "Zinc Sulphate" },
          { id: "ferrous-sulphate", name: "Ferrous Sulphate" },
          { id: "boron", name: "Boron" },
          { id: "magnesium-sulphate", name: "Magnesium Sulphate" },
          { id: "manganese-sulphate", name: "Manganese Sulphate" },
          { id: "copper-sulphate", name: "Copper Sulphate" },
          { id: "multi-micronutrient-mixtures", name: "Multi-Micronutrient Mixtures" }
        ]
      },
      {
        id: "secondary-nutrients",
        name: "Secondary Nutrient Fertilizers",
        items: [
          { id: "calcium-fertilizers", name: "Calcium Fertilizers" },
          { id: "magnesium-fertilizers", name: "Magnesium Fertilizers" },
          { id: "sulphur-fertilizers", name: "Sulphur Fertilizers" },
          { id: "secondary-calcium-nitrate", name: "Calcium Nitrate" },
          { id: "secondary-gypsum", name: "Gypsum" }
        ]
      },
      {
        id: "npk-fertilizers",
        name: "NPK Fertilizers",
        items: [
          { id: "npk-10-26-26", name: "NPK 10:26:26" },
          { id: "npk-12-32-16", name: "NPK 12:32:16" },
          { id: "npk-14-35-14", name: "NPK 14:35:14" },
          { id: "npk-15-15-15", name: "NPK 15:15:15" },
          { id: "npk-17-17-17", name: "NPK 17:17:17" },
          { id: "npk-19-19-19", name: "NPK 19:19:19" },
          { id: "npk-20-20-20", name: "NPK 20:20:20" }
        ]
      },
      {
        id: "soil-conditioners",
        name: "Soil Conditioners & Amendments",
        items: [
          { id: "agricultural-lime", name: "Agricultural Lime" },
          { id: "soil-gypsum", name: "Gypsum" },
          { id: "elemental-sulphur", name: "Elemental Sulphur" },
          { id: "humic-acid", name: "Humic Acid" },
          { id: "fulvic-acid", name: "Fulvic Acid" },
          { id: "soil-reclamation-products", name: "Soil Reclamation Products" },
          { id: "organic-soil-conditioners", name: "Organic Soil Conditioners" }
        ]
      },
      {
        id: "specialty-fertilizers",
        name: "Specialty Fertilizers",
        items: [
          { id: "specialty-calcium-nitrate", name: "Calcium Nitrate" },
          { id: "potassium-nitrate", name: "Potassium Nitrate" },
          { id: "mono-ammonium-phosphate", name: "Mono Ammonium Phosphate (MAP)" },
          { id: "mono-potassium-phosphate", name: "Mono Potassium Phosphate (MKP)" },
          { id: "magnesium-nitrate", name: "Magnesium Nitrate" },
          { id: "chelated-nutrients", name: "Chelated Nutrients" },
          { id: "fertigation-fertilizers", name: "Fertigation Fertilizers" }
        ]
      },
      {
        id: "plant-nutrition-growth-supplements",
        name: "Plant Nutrition & Growth Supplements",
        items: [
          { id: "amino-acid-products", name: "Amino Acid Products" },
          { id: "seaweed-extract", name: "Seaweed Extract" },
          { id: "plant-humic-acid", name: "Humic Acid" },
          { id: "plant-fulvic-acid", name: "Fulvic Acid" },
          { id: "plant-growth-biostimulants", name: "Plant Growth Biostimulants" },
          { id: "nutritional-supplements", name: "Nutritional Supplements" }
        ]
      }
    ]
  },
  {
    id: "crop-protection",
    name: "Crop Protection",
    icon: "🛡️",
    image: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      { id: "insecticides", name: "Insecticides" },
      { id: "fungicides", name: "Fungicides" },
      { id: "herbicides", name: "Herbicides" },
      { id: "biopesticides", name: "Biopesticides" },
      { id: "plant-growth-regulators", name: "Plant Growth Regulators" },
      { id: "pest-control", name: "Pest Control Products" }
    ]
  },
  {
    id: "machinery",
    name: "Agricultural Machinery",
    icon: "🚜",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      {
        id: "tractors",
        name: "Tractors & Power Equipment",
        items: [
          { id: "tractors-mini-tractors", name: "Mini Tractors" },
          { id: "tractors-compact-tractors", name: "Compact Tractors" },
          { id: "tractors-utility-tractors", name: "Utility Tractors" },
          { id: "tractors-2wd-tractors", name: "2WD Tractors" },
          { id: "tractors-4wd-tractors", name: "4WD Tractors" },
          { id: "tractors-power-tillers", name: "Power Tillers" },
          { id: "tractors-power-weeders", name: "Power Weeders" },
          { id: "tractors-mini-power-tillers", name: "Mini Power Tillers" }
        ]
      },
      {
        id: "rotavators",
        name: "Land Preparation Equipment",
        items: [
          { id: "landprep-rotavators", name: "Rotavators" },
          { id: "landprep-cultivators", name: "Cultivators" },
          { id: "landprep-disc-harrows", name: "Disc Harrows" },
          { id: "landprep-disc-ploughs", name: "Disc Ploughs" },
          { id: "landprep-mouldboard-ploughs", name: "Mouldboard Ploughs" },
          { id: "landprep-chisel-ploughs", name: "Chisel Ploughs" },
          { id: "landprep-laser-land-levellers", name: "Laser Land Levellers" },
          { id: "landprep-power-harrows", name: "Power Harrows" },
          { id: "landprep-subsoilers", name: "Subsoilers" },
          { id: "landprep-ridgers", name: "Ridgers" },
          { id: "landprep-bund-formers", name: "Bund Formers" }
        ]
      },
      {
        id: "seed-drills",
        name: "Sowing & Planting Machinery",
        items: [
          { id: "sowing-seed-drills", name: "Seed Drills" },
          { id: "sowing-zero-till-seed-drills", name: "Zero Till Seed Drills" },
          { id: "sowing-multi-crop-planters", name: "Multi-Crop Planters" },
          { id: "sowing-pneumatic-planters", name: "Pneumatic Planters" },
          { id: "sowing-maize-planters", name: "Maize Planters" },
          { id: "sowing-paddy-transplanters", name: "Paddy Transplanters" },
          { id: "sowing-potato-planters", name: "Potato Planters" },
          { id: "sowing-vegetable-seeders", name: "Vegetable Seeders" },
          { id: "sowing-fertilizer-seed-drills", name: "Fertilizer Seed Drills" },
          { id: "sowing-raised-bed-planters", name: "Raised Bed Planters" }
        ]
      },
      {
        id: "sprayers",
        name: "Spraying Equipment",
        items: [
          { id: "sprayers-manual", name: "Manual Sprayers" },
          { id: "sprayers-battery", name: "Battery Sprayers" },
          { id: "sprayers-knapsack", name: "Knapsack Sprayers" },
          { id: "sprayers-power", name: "Power Sprayers" },
          { id: "sprayers-mist-blowers", name: "Mist Blowers" },
          { id: "sprayers-tractor-mounted", name: "Tractor Mounted Sprayers" },
          { id: "sprayers-boom", name: "Boom Sprayers" },
          { id: "sprayers-orchard", name: "Orchard Sprayers" },
          { id: "sprayers-drone", name: "Drone Sprayers" },
          { id: "sprayers-ulv", name: "ULV Sprayers" }
        ]
      },
      {
        id: "harvesters",
        name: "Harvesting Machinery",
        items: [
          { id: "harvest-combine-harvesters", name: "Combine Harvesters" },
          { id: "harvest-reaper-machines", name: "Reaper Machines" },
          { id: "harvest-reaper-binder-machines", name: "Reaper Binder Machines" },
          { id: "harvest-paddy-harvesters", name: "Paddy Harvesters" },
          { id: "harvest-maize-harvesters", name: "Maize Harvesters" },
          { id: "harvest-sugarcane-harvesters", name: "Sugarcane Harvesters" },
          { id: "harvest-potato-harvesters", name: "Potato Harvesters" },
          { id: "harvest-groundnut-harvesters", name: "Groundnut Harvesters" },
          { id: "harvest-cotton-harvesters", name: "Cotton Harvesters" },
          { id: "harvest-vegetable-harvesters", name: "Vegetable Harvesters" },
          { id: "harvest-forage-harvesters", name: "Forage Harvesters" }
        ]
      },
      {
        id: "threshing-processing-machinery",
        name: "Threshing & Processing Machinery",
        items: [
          { id: "processing-wheat-threshers", name: "Wheat Threshers" },
          { id: "processing-paddy-threshers", name: "Paddy Threshers" },
          { id: "processing-multi-crop-threshers", name: "Multi-Crop Threshers" },
          { id: "processing-maize-shellers", name: "Maize Shellers" },
          { id: "processing-groundnut-decorticators", name: "Groundnut Decorticators" },
          { id: "processing-dal-mills", name: "Dal Mills" },
          { id: "processing-grain-cleaners", name: "Grain Cleaners" },
          { id: "processing-seed-graders", name: "Seed Graders" },
          { id: "processing-seed-machines", name: "Seed Processing Machines" },
          { id: "processing-grain-sorters", name: "Grain Sorters" },
          { id: "processing-winnowing-machines", name: "Winnowing Machines" }
        ]
      },
      {
        id: "irrigation-water-pump-machinery",
        name: "Irrigation & Water Pump Machinery",
        items: [
          { id: "water-diesel-pumps", name: "Diesel Water Pumps" },
          { id: "water-electric-pumps", name: "Electric Water Pumps" },
          { id: "water-solar-pumps", name: "Solar Water Pumps" },
          { id: "water-submersible-pumps", name: "Submersible Pumps" },
          { id: "water-centrifugal-pumps", name: "Centrifugal Pumps" },
          { id: "water-sprinkler-pump-sets", name: "Sprinkler Pump Sets" },
          { id: "water-engine-pump-sets", name: "Engine Pump Sets" },
          { id: "water-lifting-equipment", name: "Water Lifting Equipment" }
        ]
      },
      {
        id: "post-harvest-storage-machinery",
        name: "Post-Harvest & Storage Machinery",
        items: [
          { id: "storage-grain-dryers", name: "Grain Dryers" },
          { id: "storage-solar-dryers", name: "Solar Dryers" },
          { id: "storage-grain-cleaners", name: "Grain Cleaning Machines" },
          { id: "storage-grain-packaging-machines", name: "Grain Packaging Machines" },
          { id: "storage-weighing-machines", name: "Weighing Machines" },
          { id: "storage-moisture-meters", name: "Moisture Meters" },
          { id: "storage-silos", name: "Silos" },
          { id: "storage-bins", name: "Storage Bins" },
          { id: "storage-bag-stitching-machines", name: "Bag Stitching Machines" },
          { id: "storage-vacuum-packaging-machines", name: "Vacuum Packaging Machines" }
        ]
      },
      {
        id: "fodder-dairy-machinery",
        name: "Fodder & Dairy Machinery",
        items: [
          { id: "silage-chaff-cutters", name: "Chaff Cutters" },
          { id: "silage-fodder-choppers", name: "Fodder Choppers" },
          { id: "fodder-silage-baling-machines", name: "Silage Baling Machines" },
          { id: "fodder-hay-balers", name: "Hay Balers" },
          { id: "fodder-crushers", name: "Fodder Crushers" },
          { id: "fodder-feed-mixers", name: "Feed Mixers" },
          { id: "fodder-tmr-feed-mixers", name: "TMR Feed Mixers" },
          { id: "dairy-milking-equipment-machines", name: "Milking Machines" },
          { id: "dairy-milk-chilling-equipment", name: "Milk Chilling Equipment" },
          { id: "dairy-cattle-feed-processing-machines", name: "Cattle Feed Processing Machines" }
        ]
      },
      {
        id: "horticulture-machinery",
        name: "Horticulture Machinery",
        items: [
          { id: "horticulture-power-pruners", name: "Power Pruners" },
          { id: "horticulture-hedge-trimmers", name: "Hedge Trimmers" },
          { id: "horticulture-brush-cutters", name: "Brush Cutters" },
          { id: "horticulture-orchard-sprayers", name: "Orchard Sprayers" },
          { id: "horticulture-fruit-harvesting-tools", name: "Fruit Harvesting Tools" },
          { id: "horticulture-fruit-grading-machines", name: "Fruit Grading Machines" },
          { id: "horticulture-fruit-sorting-machines", name: "Fruit Sorting Machines" },
          { id: "horticulture-vegetable-transplanters", name: "Vegetable Transplanters" },
          { id: "horticulture-lawn-mowers", name: "Lawn Mowers" },
          { id: "horticulture-garden-tillers", name: "Garden Tillers" }
        ]
      },
      {
        id: "sugarcane-farming-machinery",
        name: "Sugarcane Farming Machinery",
        items: [
          { id: "sugarcane-planters", name: "Sugarcane Planters" },
          { id: "sugarcane-harvesters", name: "Sugarcane Harvesters" },
          { id: "sugarcane-detrashers", name: "Sugarcane Detrashers" },
          { id: "sugarcane-bud-chippers", name: "Sugarcane Bud Chippers" },
          { id: "sugarcane-stubble-shavers", name: "Sugarcane Stubble Shavers" },
          { id: "sugarcane-ratoon-management", name: "Sugarcane Ratoon Management Equipment" },
          { id: "sugarcane-juice-extractors", name: "Sugarcane Juice Extractors" }
        ]
      },
      {
        id: "farm-transport-equipment",
        name: "Farm Transport Equipment",
        items: [
          { id: "transport-tractor-trailers", name: "Tractor Trailers" },
          { id: "transport-tipping-trailers", name: "Tipping Trailers" },
          { id: "transport-farm-trolleys", name: "Farm Trolleys" },
          { id: "transport-tractor-front-loaders", name: "Tractor Front Loaders" },
          { id: "transport-mini-dumpers", name: "Mini Dumpers" },
          { id: "transport-agricultural-carts", name: "Agricultural Transport Carts" },
          { id: "transport-hydraulic-trailers", name: "Hydraulic Trailers" }
        ]
      },
      {
        id: "agricultural-drones-smart-machinery",
        name: "Agricultural Drones & Smart Machinery",
        items: [
          { id: "smart-spraying-drones", name: "Spraying Drones" },
          { id: "smart-mapping-drones", name: "Mapping Drones" },
          { id: "smart-survey-drones", name: "Survey Drones" },
          { id: "smart-gps-guidance-systems", name: "GPS Guidance Systems" },
          { id: "smart-tractor-autosteer-systems", name: "Tractor Autosteer Systems" },
          { id: "smart-soil-sensors", name: "Soil Sensors" },
          { id: "smart-crop-monitoring-systems", name: "Crop Monitoring Systems" },
          { id: "smart-irrigation-controllers", name: "Automated Irrigation Controllers" },
          { id: "smart-farm-robots", name: "Farm Robots" },
          { id: "smart-farming-equipment", name: "Smart Farming Equipment" }
        ]
      },
      {
        id: "machinery-spare-parts",
        name: "Machinery Spare Parts & Accessories",
        items: [
          { id: "spares-tractor-spare-parts", name: "Tractor Spare Parts" },
          { id: "spares-rotavator-blades", name: "Rotavator Blades" },
          { id: "spares-cultivator-tines", name: "Cultivator Tines" },
          { id: "spares-sprayer-pumps", name: "Sprayer Pumps" },
          { id: "spares-sprayer-nozzles", name: "Sprayer Nozzles" },
          { id: "spares-sprayer-pipes", name: "Sprayer Pipes" },
          { id: "spares-tractor-tyres", name: "Tractor Tyres" },
          { id: "spares-tractor-batteries", name: "Tractor Batteries" },
          { id: "spares-belts-bearings", name: "Belts & Bearings" },
          { id: "spares-filters", name: "Filters" },
          { id: "spares-engine-parts", name: "Engine Parts" },
          { id: "spares-harvester-spare-parts", name: "Harvester Spare Parts" },
          { id: "spares-power-tiller-spare-parts", name: "Power Tiller Spare Parts" }
        ]
      },
      {
        id: "small-scale-handheld-machinery",
        name: "Small-Scale & Handheld Farm Machinery",
        items: [
          { id: "small-mini-harvesters", name: "Mini Harvesters" },
          { id: "small-mini-tillers", name: "Mini Tillers" },
          { id: "small-portable-sprayers", name: "Portable Sprayers" },
          { id: "small-electric-pruning-machines", name: "Electric Pruning Machines" },
          { id: "small-battery-brush-cutters", name: "Battery Brush Cutters" },
          { id: "small-portable-grain-threshers", name: "Portable Grain Threshers" },
          { id: "small-seed-drills", name: "Small Seed Drills" },
          { id: "small-portable-grain-cleaners", name: "Portable Grain Cleaners" }
        ]
      }
    ]
  },
  {
    id: "irrigation",
    name: "Irrigation Systems",
    icon: "💧",
    image: "https://images.unsplash.com/photo-1743706017581-5bc067dde7c3?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      {
        id: "drip-irrigation-systems",
        name: "Drip Irrigation Systems",
        items: [
          { id: "drip-online", name: "Online Drip Irrigation" },
          { id: "drip-inline", name: "Inline Drip Irrigation" },
          { id: "drip-laterals", name: "Drip Laterals" },
          { id: "drip-pipes", name: "Drip Pipes" },
          { id: "drip-emitters", name: "Drip Emitters" },
          { id: "drip-button-drippers", name: "Button Drippers" },
          { id: "drip-adjustable-drippers", name: "Adjustable Drippers" },
          { id: "drip-micro-tubes", name: "Micro Tubes" },
          { id: "drip-irrigation-kits", name: "Drip Irrigation Kits" },
          { id: "drip-pot-kits", name: "Pot Drip Irrigation Kits" }
        ]
      },
      {
        id: "sprinkler-irrigation-systems",
        name: "Sprinkler Irrigation Systems",
        items: [
          { id: "sprinkler-mini", name: "Mini Sprinklers" },
          { id: "sprinkler-micro", name: "Micro Sprinklers" },
          { id: "sprinkler-impact", name: "Impact Sprinklers" },
          { id: "sprinkler-rain-guns", name: "Rain Guns" },
          { id: "sprinkler-rotating", name: "Rotating Sprinklers" },
          { id: "sprinkler-pop-up", name: "Pop-up Sprinklers" },
          { id: "sprinkler-portable", name: "Portable Sprinklers" },
          { id: "sprinkler-kits", name: "Sprinkler Irrigation Kits" },
          { id: "sprinkler-risers", name: "Sprinkler Risers" }
        ]
      },
      {
        id: "irrigation-pipes-tubes",
        name: "Irrigation Pipes & Tubes",
        items: [
          { id: "pipes-pvc", name: "PVC Pipes" },
          { id: "pipes-hdpe", name: "HDPE Pipes" },
          { id: "pipes-ldpe", name: "LDPE Pipes" },
          { id: "pipes-mdpe", name: "MDPE Pipes" },
          { id: "pipes-upvc", name: "UPVC Pipes" },
          { id: "pipes-flexible", name: "Flexible Irrigation Pipes" },
          { id: "pipes-lay-flat", name: "Lay Flat Pipes" },
          { id: "pipes-suction", name: "Suction Pipes" },
          { id: "pipes-delivery", name: "Delivery Pipes" },
          { id: "pipes-hose", name: "Hose Pipes" }
        ]
      },
      {
        id: "water-pumps-motors",
        name: "Water Pumps & Motors",
        items: [
          { id: "pump-submersible", name: "Submersible Pumps" },
          { id: "pump-centrifugal", name: "Centrifugal Pumps" },
          { id: "pump-monoblock", name: "Monoblock Pumps" },
          { id: "pump-surface", name: "Surface Pumps" },
          { id: "pump-diesel", name: "Diesel Water Pumps" },
          { id: "pump-electric", name: "Electric Water Pumps" },
          { id: "pump-solar", name: "Solar Water Pumps" },
          { id: "pump-borewell", name: "Borewell Pumps" },
          { id: "pump-openwell", name: "Openwell Pumps" },
          { id: "pump-booster", name: "Booster Pumps" }
        ]
      },
      {
        id: "irrigation-filters",
        name: "Irrigation Filters",
        items: [
          { id: "filter-screen", name: "Screen Filters" },
          { id: "filter-disc", name: "Disc Filters" },
          { id: "filter-sand", name: "Sand Filters" },
          { id: "filter-media", name: "Media Filters" },
          { id: "filter-hydrocyclone", name: "Hydrocyclone Filters" },
          { id: "filter-fertigation", name: "Fertigation Filters" },
          { id: "filter-accessories", name: "Filter Accessories" }
        ]
      },
      {
        id: "valves-connectors",
        name: "Valves & Connectors",
        items: [
          { id: "valve-ball", name: "Ball Valves" },
          { id: "valve-gate", name: "Gate Valves" },
          { id: "valve-non-return", name: "Non-Return Valves" },
          { id: "valve-air-release", name: "Air Release Valves" },
          { id: "valve-flush", name: "Flush Valves" },
          { id: "valve-control", name: "Control Valves" },
          { id: "connector-drip", name: "Drip Connectors" },
          { id: "connector-tee", name: "Tee Connectors" },
          { id: "connector-elbow", name: "Elbow Connectors" },
          { id: "connector-joiners", name: "Joiners" },
          { id: "connector-end-caps", name: "End Caps" },
          { id: "connector-grommets", name: "Grommets" },
          { id: "connector-take-off", name: "Take-off Connectors" }
        ]
      },
      {
        id: "fertigation-equipment",
        name: "Fertigation Equipment",
        items: [
          { id: "fertigation-venturi-injectors", name: "Venturi Fertilizer Injectors" },
          { id: "fertigation-tanks", name: "Fertilizer Tanks" },
          { id: "fertigation-pumps", name: "Fertigation Pumps" },
          { id: "fertigation-dosing-pumps", name: "Dosing Pumps" },
          { id: "fertigation-injectors", name: "Fertilizer Injectors" },
          { id: "fertigation-units", name: "Fertigation Units" },
          { id: "fertigation-automatic-systems", name: "Automatic Fertigation Systems" }
        ]
      },
      {
        id: "irrigation-controllers-automation",
        name: "Irrigation Controllers & Automation",
        items: [
          { id: "automation-controllers", name: "Automatic Irrigation Controllers" },
          { id: "automation-digital-timers", name: "Digital Timers" },
          { id: "automation-flow-controllers", name: "Water Flow Controllers" },
          { id: "automation-moisture-controllers", name: "Moisture-Based Controllers" },
          { id: "automation-solenoid-valves", name: "Solenoid Valves" },
          { id: "automation-smart-controllers", name: "Smart Irrigation Controllers" },
          { id: "automation-remote-systems", name: "Remote Irrigation Systems" },
          { id: "automation-sensor-systems", name: "Sensor-Based Irrigation Systems" }
        ]
      },
      {
        id: "water-storage-management",
        name: "Water Storage & Management",
        items: [
          { id: "water-storage-tanks", name: "Water Storage Tanks" },
          { id: "water-farm-pond-liners", name: "Farm Ponds Liners" },
          { id: "water-hdpe-pond-liners", name: "HDPE Pond Liners" },
          { id: "water-tank-accessories", name: "Water Tank Accessories" },
          { id: "water-level-indicators", name: "Water Level Indicators" },
          { id: "water-flow-meters", name: "Water Flow Meters" },
          { id: "water-pressure-gauges", name: "Pressure Gauges" },
          { id: "water-meters", name: "Water Meters" }
        ]
      },
      {
        id: "micro-irrigation-accessories",
        name: "Micro Irrigation Accessories",
        items: [
          { id: "micro-drip-punches", name: "Drip Punches" },
          { id: "micro-grommets", name: "Grommets" },
          { id: "micro-joiners", name: "Joiners" },
          { id: "micro-end-plugs", name: "End Plugs" },
          { id: "micro-pipe-clamps", name: "Pipe Clamps" },
          { id: "micro-rubber-rings", name: "Rubber Rings" },
          { id: "micro-repair-connectors", name: "Drip Repair Connectors" },
          { id: "micro-lateral-holders", name: "Lateral Holders" },
          { id: "micro-mini-valves", name: "Mini Valves" },
          { id: "micro-pipe-fittings", name: "Pipe Fittings" }
        ]
      },
      {
        id: "rainwater-harvesting-equipment",
        name: "Rainwater Harvesting Equipment",
        items: [
          { id: "rainwater-pipes", name: "Rainwater Collection Pipes" },
          { id: "rainwater-filters", name: "Rainwater Filters" },
          { id: "rainwater-recharge-pit-materials", name: "Recharge Pit Materials" },
          { id: "rainwater-collection-tanks", name: "Collection Tanks" },
          { id: "rainwater-first-flush-devices", name: "First Flush Devices" },
          { id: "rainwater-recharge-accessories", name: "Recharge Accessories" }
        ]
      },
      {
        id: "irrigation-tools-testing",
        name: "Irrigation Tools & Testing Instruments",
        items: [
          { id: "tools-water-pressure-gauges", name: "Water Pressure Gauges" },
          { id: "tools-flow-meters", name: "Flow Meters" },
          { id: "tools-soil-moisture-meters", name: "Soil Moisture Meters" },
          { id: "tools-water-ph-meters", name: "Water pH Meters" },
          { id: "tools-ec-meters", name: "EC Meters" },
          { id: "tools-water-quality-kits", name: "Water Quality Testing Kits" },
          { id: "tools-pipe-cutting-tools", name: "Pipe Cutting Tools" },
          { id: "tools-drip-installation-tools", name: "Drip Installation Tools" }
        ]
      }
    ]
  },
  {
    id: "tools",
    name: "Farming Tools",
    icon: "🧤",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      {
        id: "digging-land-preparation",
        name: "Digging & Land Preparation Tools",
        items: [
          { id: "digging-spades", name: "Spades" },
          { id: "digging-shovels", name: "Shovels" },
          { id: "digging-pickaxes", name: "Pickaxes" },
          { id: "digging-hoes", name: "Hoes" },
          { id: "digging-garden-forks", name: "Garden Forks" },
          { id: "digging-hand-cultivators", name: "Hand Cultivators" },
          { id: "digging-hand-trowels", name: "Hand Trowels" },
          { id: "digging-mattocks", name: "Mattocks" },
          { id: "digging-soil-rakes", name: "Soil Rakes" },
          { id: "digging-hand-ploughs", name: "Hand Ploughs" }
        ]
      },
      {
        id: "cutting-harvesting-tools",
        name: "Cutting & Harvesting Tools",
        items: [
          { id: "cutting-sickles", name: "Sickles" },
          { id: "cutting-hand-scythes", name: "Hand Scythes" },
          { id: "cutting-harvesting-knives", name: "Harvesting Knives" },
          { id: "cutting-pruning-saws", name: "Pruning Saws" },
          { id: "cutting-garden-shears", name: "Garden Shears" },
          { id: "cutting-fruit-harvesting-cutters", name: "Fruit Harvesting Cutters" },
          { id: "cutting-sugarcane-knives", name: "Sugarcane Cutting Knives" },
          { id: "cutting-coconut-tools", name: "Coconut Harvesting Tools" },
          { id: "cutting-vegetable-knives", name: "Vegetable Harvesting Knives" }
        ]
      },
      {
        id: "weeding-tools",
        name: "Weeding Tools",
        items: [
          { id: "weeding-hand-weeders", name: "Hand Weeders" },
          { id: "weeding-wheel-hoes", name: "Wheel Hoes" },
          { id: "weeding-push-pull-weeders", name: "Push-Pull Weeders" },
          { id: "weeding-cono-weeders", name: "Cono Weeders" },
          { id: "weeding-paddy-weeders", name: "Paddy Weeders" },
          { id: "weeding-long-handle", name: "Long-Handle Weeders" },
          { id: "weeding-rotary", name: "Rotary Weeders" },
          { id: "weeding-manual-intercultivators", name: "Manual Intercultivators" }
        ]
      },
      {
        id: "pruning-trimming-tools",
        name: "Pruning & Trimming Tools",
        items: [
          { id: "pruning-hand-pruners", name: "Hand Pruners" },
          { id: "pruning-bypass-pruners", name: "Bypass Pruners" },
          { id: "pruning-anvil-pruners", name: "Anvil Pruners" },
          { id: "pruning-loppers", name: "Loppers" },
          { id: "pruning-hedge-shears", name: "Hedge Shears" },
          { id: "pruning-saws", name: "Pruning Saws" },
          { id: "pruning-pole-pruners", name: "Pole Pruners" },
          { id: "pruning-grafting-knives", name: "Grafting Knives" },
          { id: "pruning-budding-knives", name: "Budding Knives" }
        ]
      },
      {
        id: "sowing-planting-tools",
        name: "Sowing & Planting Tools",
        items: [
          { id: "planting-manual-seeders", name: "Manual Seeders" },
          { id: "planting-hand-seed-planters", name: "Hand Seed Planters" },
          { id: "planting-dibblers", name: "Dibblers" },
          { id: "planting-seedling-transplanters", name: "Seedling Transplanters" },
          { id: "planting-bulb-planters", name: "Bulb Planters" },
          { id: "planting-vegetable-planters", name: "Vegetable Planters" },
          { id: "planting-seedling-tray-tools", name: "Seedling Tray Tools" },
          { id: "planting-fertilizer-applicators", name: "Hand Fertilizer Applicators" }
        ]
      },
      {
        id: "spraying-protection-tools",
        name: "Spraying & Plant Protection Tools",
        items: [
          { id: "spray-compression-sprayers", name: "Hand Compression Sprayers" },
          { id: "spray-hand-operated", name: "Hand Operated Sprayers" },
          { id: "spray-knapsack", name: "Knapsack Sprayers" },
          { id: "spray-battery", name: "Battery Sprayers" },
          { id: "spray-hand-dusting", name: "Hand Dusting Equipment" },
          { id: "spray-guns", name: "Spray Guns" },
          { id: "spray-lances", name: "Spray Lances" },
          { id: "spray-nozzles", name: "Spray Nozzles" },
          { id: "spray-hose-pipes", name: "Sprayer Hose Pipes" },
          { id: "spray-accessories", name: "Sprayer Accessories" }
        ]
      },
      {
        id: "watering-irrigation-tools",
        name: "Watering & Irrigation Hand Tools",
        items: [
          { id: "watering-cans", name: "Watering Cans" },
          { id: "watering-garden-hoses", name: "Garden Hoses" },
          { id: "watering-hose-nozzles", name: "Hose Nozzles" },
          { id: "watering-hand-pumps", name: "Hand Water Pumps" },
          { id: "watering-wands", name: "Watering Wands" },
          { id: "watering-manual-dispensers", name: "Manual Water Dispensers" },
          { id: "watering-hose-connectors", name: "Hose Connectors" }
        ]
      },
      {
        id: "soil-testing-measuring-tools",
        name: "Soil Testing & Measuring Tools",
        items: [
          { id: "measure-soil-ph-meters", name: "Soil pH Meters" },
          { id: "measure-soil-moisture-meters", name: "Soil Moisture Meters" },
          { id: "measure-soil-thermometers", name: "Soil Thermometers" },
          { id: "measure-measuring-tapes", name: "Measuring Tapes" },
          { id: "measure-measuring-wheels", name: "Measuring Wheels" },
          { id: "measure-rain-gauges", name: "Rain Gauges" },
          { id: "measure-thermometers", name: "Thermometers" },
          { id: "measure-digital-weighing-scales", name: "Digital Weighing Scales" },
          { id: "measure-refractometers", name: "Refractometers" }
        ]
      },
      {
        id: "gardening-nursery-tools",
        name: "Gardening & Nursery Tools",
        items: [
          { id: "nursery-garden-trowels", name: "Garden Trowels" },
          { id: "nursery-hand-forks", name: "Hand Forks" },
          { id: "nursery-garden-rakes", name: "Garden Rakes" },
          { id: "nursery-hand-cultivators", name: "Hand Cultivators" },
          { id: "nursery-transplanting-tools", name: "Transplanting Tools" },
          { id: "nursery-seedling-dibblers", name: "Seedling Dibblers" },
          { id: "nursery-pruning-tools", name: "Nursery Pruning Tools" },
          { id: "nursery-root-cutters", name: "Root Cutters" },
          { id: "nursery-plant-support-stakes", name: "Plant Support Stakes" },
          { id: "nursery-grafting-kits", name: "Grafting Kits" }
        ]
      },
      {
        id: "fruit-orchard-tools",
        name: "Fruit & Orchard Management Tools",
        items: [
          { id: "orchard-fruit-picking-poles", name: "Fruit Picking Poles" },
          { id: "orchard-harvesting-bags", name: "Fruit Harvesting Bags" },
          { id: "orchard-ladders", name: "Orchard Ladders" },
          { id: "orchard-grafting-knives", name: "Grafting Knives" },
          { id: "orchard-pruning-shears", name: "Pruning Shears" },
          { id: "orchard-branch-cutters", name: "Branch Cutters" },
          { id: "orchard-fruit-thinning-tools", name: "Fruit Thinning Tools" },
          { id: "orchard-tree-trimming-saws", name: "Tree Trimming Saws" },
          { id: "orchard-fruit-collection-nets", name: "Fruit Collection Nets" }
        ]
      },
      {
        id: "protective-safety-equipment",
        name: "Protective & Safety Equipment",
        items: [
          { id: "safety-agricultural-gloves", name: "Agricultural Gloves" },
          { id: "safety-goggles", name: "Safety Goggles" },
          { id: "safety-face-shields", name: "Face Shields" },
          { id: "safety-protective-aprons", name: "Protective Aprons" },
          { id: "safety-gumboots", name: "Gumboots" },
          { id: "safety-shoes", name: "Safety Shoes" },
          { id: "safety-dust-masks", name: "Dust Masks" },
          { id: "safety-ear-protection", name: "Ear Protection" },
          { id: "safety-protective-clothing", name: "Protective Clothing" }
        ]
      },
      {
        id: "tool-accessories-spare-parts",
        name: "Tool Accessories & Spare Parts",
        items: [
          { id: "parts-tool-handles", name: "Tool Handles" },
          { id: "parts-replacement-blades", name: "Replacement Blades" },
          { id: "parts-sickle-blades", name: "Sickle Blades" },
          { id: "parts-pruner-blades", name: "Pruner Blades" },
          { id: "parts-sharpening-stones", name: "Sharpening Stones" },
          { id: "parts-tool-sharpeners", name: "Tool Sharpeners" },
          { id: "parts-nuts-bolts", name: "Nuts & Bolts" },
          { id: "parts-sprayer-nozzles", name: "Sprayer Nozzles" },
          { id: "parts-sprayer-seals", name: "Sprayer Seals" },
          { id: "parts-replacement-springs", name: "Replacement Springs" }
        ]
      },
      {
        id: "handheld-power-tools",
        name: "Handheld Power Tools",
        items: [
          { id: "power-battery-pruning-shears", name: "Battery Pruning Shears" },
          { id: "power-electric-grass-trimmers", name: "Electric Grass Trimmers" },
          { id: "power-brush-cutters", name: "Brush Cutters" },
          { id: "power-hedge-trimmers", name: "Hedge Trimmers" },
          { id: "power-electric-chainsaws", name: "Electric Chainsaws" },
          { id: "power-battery-saws", name: "Battery-operated Saws" },
          { id: "power-portable-weeders", name: "Portable Power Weeders" },
          { id: "power-electric-garden-tillers", name: "Electric Garden Tillers" }
        ]
      }
    ]
  },
  {
    id: "farm-supplies",
    name: "Farm Supplies & Accessories",
    icon: "🧺",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      {
        id: "mulching-materials",
        name: "Mulching Materials",
        items: [
          { id: "mulch-black-film", name: "Black Mulching Film" },
          { id: "mulch-silver-black-film", name: "Silver-Black Mulching Film" },
          { id: "mulch-white-black-film", name: "White-Black Mulching Film" },
          { id: "mulch-transparent-film", name: "Transparent Mulching Film" },
          { id: "mulch-biodegradable-film", name: "Biodegradable Mulch Film" },
          { id: "mulch-organic-sheets", name: "Organic Mulching Sheets" },
          { id: "mulch-paper", name: "Mulching Paper" },
          { id: "mulch-pins-pegs", name: "Mulching Pins & Pegs" }
        ]
      },
      {
        id: "shade-protection-nets",
        name: "Shade Nets & Protective Nets",
        items: [
          { id: "net-green-shade", name: "Green Shade Nets" },
          { id: "net-black-shade", name: "Black Shade Nets" },
          { id: "net-white-shade", name: "White Shade Nets" },
          { id: "net-anti-insect", name: "Anti-Insect Nets" },
          { id: "net-anti-bird", name: "Anti-Bird Nets" },
          { id: "net-anti-hail", name: "Anti-Hail Nets" },
          { id: "net-anti-thrips", name: "Anti-Thrips Nets" },
          { id: "net-crop-protection", name: "Crop Protection Nets" },
          { id: "net-wind-protection", name: "Wind Protection Nets" }
        ]
      },
      {
        id: "greenhouse-polyhouse-materials",
        name: "Greenhouse & Polyhouse Materials",
        items: [
          { id: "polyhouse-greenhouse-films", name: "Greenhouse Films" },
          { id: "polyhouse-uv-films", name: "UV Stabilized Films" },
          { id: "polyhouse-covering-sheets", name: "Polyhouse Covering Sheets" },
          { id: "polyhouse-shade-materials", name: "Shade Net Materials" },
          { id: "polyhouse-insect-nets", name: "Insect-Proof Nets" },
          { id: "polyhouse-clips", name: "Greenhouse Clips" },
          { id: "polyhouse-locks", name: "Greenhouse Locks" },
          { id: "polyhouse-gi-pipes-fittings", name: "GI Pipes & Fittings" },
          { id: "polyhouse-fasteners", name: "Greenhouse Fasteners" },
          { id: "polyhouse-ventilation", name: "Ventilation Accessories" }
        ]
      },
      {
        id: "nursery-supplies",
        name: "Nursery Supplies",
        items: [
          { id: "nursery-seedling-trays", name: "Seedling Trays" },
          { id: "nursery-pro-trays", name: "Pro-Trays" },
          { id: "nursery-cocopeat-blocks", name: "Cocopeat Blocks" },
          { id: "nursery-cocopeat-bricks", name: "Cocopeat Bricks" },
          { id: "nursery-pots", name: "Nursery Pots" },
          { id: "nursery-grow-bags", name: "Grow Bags" },
          { id: "nursery-seedling-bags", name: "Seedling Bags" },
          { id: "nursery-root-trainers", name: "Root Trainers" },
          { id: "nursery-germination-trays", name: "Germination Trays" },
          { id: "nursery-plant-labels", name: "Plant Labels" },
          { id: "nursery-netting", name: "Nursery Netting" }
        ]
      },
      {
        id: "plant-support-materials",
        name: "Plant Support Materials",
        items: [
          { id: "support-trellising-nets", name: "Trellising Nets" },
          { id: "support-crop-nets", name: "Crop Support Nets" },
          { id: "support-plant-sticks", name: "Plant Support Sticks" },
          { id: "support-bamboo-sticks", name: "Bamboo Sticks" },
          { id: "support-plant-clips", name: "Plant Clips" },
          { id: "support-plant-ties", name: "Plant Ties" },
          { id: "support-garden-twines", name: "Garden Twines" },
          { id: "support-wires", name: "Support Wires" },
          { id: "support-tomato-clips", name: "Tomato Support Clips" },
          { id: "support-climbing-plants", name: "Climbing Plant Supports" }
        ]
      },
      {
        id: "farm-packaging-materials",
        name: "Farm Packaging Materials",
        items: [
          { id: "packaging-agricultural-bags", name: "Agricultural Packaging Bags" },
          { id: "packaging-hdpe-bags", name: "HDPE Bags" },
          { id: "packaging-pp-woven-bags", name: "PP Woven Bags" },
          { id: "packaging-grain-bags", name: "Grain Storage Bags" },
          { id: "packaging-vegetable-bags", name: "Vegetable Packaging Bags" },
          { id: "packaging-fruit-crates", name: "Fruit Packaging Crates" },
          { id: "packaging-harvesting-crates", name: "Harvesting Crates" },
          { id: "packaging-jute-bags", name: "Jute Bags" },
          { id: "packaging-net-bags", name: "Net Bags" },
          { id: "packaging-films", name: "Packaging Films" },
          { id: "packaging-bag-thread", name: "Bag Stitching Thread" }
        ]
      },
      {
        id: "tarpaulins-farm-covers",
        name: "Tarpaulins & Farm Covers",
        items: [
          { id: "cover-agricultural-tarpaulins", name: "Agricultural Tarpaulins" },
          { id: "cover-waterproof-tarpaulins", name: "Waterproof Tarpaulins" },
          { id: "cover-grain-drying-sheets", name: "Grain Drying Sheets" },
          { id: "cover-silage-covers", name: "Silage Covers" },
          { id: "cover-hay-covers", name: "Hay Covers" },
          { id: "cover-ground-covers", name: "Ground Covers" },
          { id: "cover-pond-covers", name: "Pond Covers" },
          { id: "cover-equipment-covers", name: "Equipment Covers" },
          { id: "cover-truck-covers", name: "Truck Covers" }
        ]
      },
      {
        id: "growing-media-substrates",
        name: "Growing Media & Substrates",
        items: [
          { id: "media-cocopeat", name: "Cocopeat" },
          { id: "media-perlite", name: "Perlite" },
          { id: "media-vermiculite", name: "Vermiculite" },
          { id: "media-rockwool", name: "Rockwool" },
          { id: "media-peat-moss", name: "Peat Moss" },
          { id: "media-expanded-clay", name: "Expanded Clay Pellets" },
          { id: "media-potting-mix", name: "Potting Mix" },
          { id: "media-germination-mix", name: "Seed Germination Mix" },
          { id: "media-organic", name: "Organic Growing Media" },
          { id: "media-soilless", name: "Soil-less Growing Media" }
        ]
      },
      {
        id: "gardening-planting-accessories",
        name: "Gardening & Planting Accessories",
        items: [
          { id: "garden-supplies-grow-bags", name: "Grow Bags" },
          { id: "garden-plastic-pots", name: "Plastic Pots" },
          { id: "garden-hanging-pots", name: "Hanging Pots" },
          { id: "garden-plant-saucers", name: "Plant Saucers" },
          { id: "garden-labels", name: "Garden Labels" },
          { id: "garden-support-rings", name: "Plant Support Rings" },
          { id: "garden-plant-ties", name: "Plant Ties" },
          { id: "garden-rooting-trays", name: "Rooting Trays" },
          { id: "garden-seed-storage", name: "Seed Storage Boxes" },
          { id: "garden-mats", name: "Gardening Mats" }
        ]
      },
      {
        id: "farm-fencing-security",
        name: "Farm Fencing & Security Materials",
        items: [
          { id: "fencing-barbed-wire", name: "Barbed Wire" },
          { id: "fencing-chain-link", name: "Chain Link Fencing" },
          { id: "fencing-gi-wire", name: "GI Wire" },
          { id: "fencing-solar-accessories", name: "Solar Fencing Accessories" },
          { id: "fencing-electric-insulators", name: "Electric Fence Insulators" },
          { id: "fencing-poles", name: "Fencing Poles" },
          { id: "fencing-plastic-nets", name: "Plastic Fencing Nets" },
          { id: "fencing-bird-nets", name: "Bird Protection Nets" },
          { id: "fencing-boundary-markers", name: "Boundary Marking Materials" }
        ]
      },
      {
        id: "harvesting-crop-handling",
        name: "Harvesting & Crop Handling Supplies",
        items: [
          { id: "handling-harvesting-crates", name: "Harvesting Crates" },
          { id: "handling-fruit-bags", name: "Fruit Collection Bags" },
          { id: "handling-grain-drying-mats", name: "Grain Drying Mats" },
          { id: "handling-sorting-trays", name: "Sorting Trays" },
          { id: "handling-plastic-baskets", name: "Plastic Baskets" },
          { id: "handling-harvesting-nets", name: "Harvesting Nets" },
          { id: "handling-grain-containers", name: "Grain Storage Containers" },
          { id: "handling-vegetable-bins", name: "Vegetable Collection Bins" },
          { id: "handling-fruit-trays", name: "Fruit Packing Trays" }
        ]
      },
      {
        id: "mushroom-farming-supplies",
        name: "Mushroom Farming Supplies",
        items: [
          { id: "mushroom-growing-bags", name: "Mushroom Growing Bags" },
          { id: "mushroom-substrate", name: "Mushroom Substrate" },
          { id: "farm-mushroom-spawn", name: "Mushroom Spawn" },
          { id: "mushroom-humidity-controllers", name: "Humidity Controllers" },
          { id: "mushroom-growing-trays", name: "Mushroom Growing Trays" },
          { id: "mushroom-humidifiers", name: "Humidifiers" },
          { id: "mushroom-shelving", name: "Mushroom Shelving Materials" },
          { id: "farm-mushroom-cultivation-kits", name: "Mushroom Cultivation Kits" }
        ]
      },
      {
        id: "organic-farming-supplies",
        name: "Organic Farming Supplies",
        items: [
          { id: "organic-composting-bags", name: "Composting Bags" },
          { id: "organic-vermicompost-beds", name: "Vermicompost Beds" },
          { id: "organic-vermicompost-beds-alt", name: "Vermibeds" },
          { id: "organic-compost-bins", name: "Compost Bins" },
          { id: "organic-waste-collectors", name: "Organic Waste Collectors" },
          { id: "organic-bioenzyme-supplies", name: "Bio-Enzyme Composting Supplies" },
          { id: "organic-earthworm-culture", name: "Earthworm Culture" },
          { id: "organic-mulching-materials", name: "Organic Mulching Materials" }
        ]
      },
      {
        id: "farm-maintenance-utility",
        name: "Farm Maintenance & Utility Supplies",
        items: [
          { id: "utility-agricultural-ropes", name: "Agricultural Ropes" },
          { id: "utility-binding-wires", name: "Binding Wires" },
          { id: "utility-plastic-buckets", name: "Plastic Buckets" },
          { id: "utility-water-drums", name: "Water Storage Drums" },
          { id: "utility-tool-storage-boxes", name: "Farm Tool Storage Boxes" },
          { id: "utility-trolley-accessories", name: "Farm Trolleys Accessories" },
          { id: "utility-cleaning-brushes", name: "Cleaning Brushes" },
          { id: "utility-storage-containers", name: "Storage Containers" },
          { id: "utility-repair-tapes", name: "Repair Tapes" },
          { id: "utility-fasteners-clamps", name: "Fasteners & Clamps" }
        ]
      }
    ]
  },
  {
    id: "exotic-specialty-farming",
    name: "Exotic & Specialty Farming Products",
    icon: "🪴",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      {
        id: "exotic-fruit-plants-seeds",
        name: "Exotic Fruit Plants & Seeds",
        items: [
          { id: "dragon-fruit", name: "Dragon Fruit" },
          { id: "avocado", name: "Avocado" },
          { id: "kiwi", name: "Kiwi" },
          { id: "passion-fruit", name: "Passion Fruit" },
          { id: "strawberry", name: "Strawberry" },
          { id: "blueberry", name: "Blueberry" },
          { id: "fig", name: "Fig" },
          { id: "rambutan", name: "Rambutan" },
          { id: "thai-guava", name: "Thai Guava" }
        ]
      },
      {
        id: "exotic-vegetable-seeds",
        name: "Exotic Vegetable Seeds",
        items: [
          { id: "exotic-broccoli", name: "Broccoli" },
          { id: "lettuce", name: "Lettuce" },
          { id: "kale", name: "Kale" },
          { id: "red-cabbage", name: "Red Cabbage" },
          { id: "zucchini", name: "Zucchini" },
          { id: "brussels-sprouts", name: "Brussels Sprouts" },
          { id: "celery", name: "Celery" },
          { id: "colored-cauliflower", name: "Colored Cauliflower" }
        ]
      },
      {
        id: "hydroponic-farming-products",
        name: "Hydroponic Farming Products",
        items: [
          { id: "hydroponic-nutrients", name: "Hydroponic Nutrients" },
          { id: "hydroponic-cocopeat", name: "Cocopeat" },
          { id: "rockwool", name: "Rockwool" },
          { id: "net-pots", name: "Net Pots" },
          { id: "growing-channels", name: "Growing Channels" },
          { id: "hydroponic-systems", name: "Hydroponic Systems" },
          { id: "hydroponic-ph-ec-meters", name: "pH & EC Meters" }
        ]
      },
      {
        id: "exotic-flower-seeds-plants",
        name: "Exotic Flower Seeds & Plants",
        items: [
          { id: "orchids", name: "Orchids" },
          { id: "anthurium", name: "Anthurium" },
          { id: "gerbera", name: "Gerbera" },
          { id: "tulip", name: "Tulip" },
          { id: "lily", name: "Lily" },
          { id: "lisianthus", name: "Lisianthus" },
          { id: "bird-of-paradise", name: "Bird of Paradise" }
        ]
      },
      {
        id: "exotic-ornamental-plants",
        name: "Exotic Ornamental Plants",
        items: [
          { id: "monstera", name: "Monstera" },
          { id: "philodendron", name: "Philodendron" },
          { id: "alocasia", name: "Alocasia" },
          { id: "calathea", name: "Calathea" },
          { id: "ficus-varieties", name: "Ficus Varieties" },
          { id: "succulents", name: "Succulents" },
          { id: "cactus", name: "Cactus" }
        ]
      },
      {
        id: "specialty-mushroom-farming",
        name: "Specialty Mushroom Farming",
        items: [
          { id: "button-mushroom", name: "Button Mushroom" },
          { id: "oyster-mushroom", name: "Oyster Mushroom" },
          { id: "shiitake-mushroom", name: "Shiitake Mushroom" },
          { id: "milky-mushroom", name: "Milky Mushroom" },
          { id: "mushroom-spawn", name: "Mushroom Spawn" },
          { id: "mushroom-growing-kits", name: "Mushroom Growing Kits" }
        ]
      },
      {
        id: "microgreens-specialty-seeds",
        name: "Microgreens & Specialty Seeds",
        items: [
          { id: "broccoli-microgreens", name: "Broccoli Microgreens" },
          { id: "radish-microgreens", name: "Radish Microgreens" },
          { id: "sunflower-microgreens", name: "Sunflower Microgreens" },
          { id: "pea-shoots", name: "Pea Shoots" },
          { id: "mustard-microgreens", name: "Mustard Microgreens" },
          { id: "specialty-herb-seeds", name: "Specialty Herb Seeds" }
        ]
      },
      {
        id: "advanced-farming-kits",
        name: "Advanced Farming Kits",
        items: [
          { id: "polyhouse-kits", name: "Polyhouse Kits" },
          { id: "shade-net-kits", name: "Shade Net Kits" },
          { id: "vertical-farming-kits", name: "Vertical Farming Kits" },
          { id: "mushroom-cultivation-kits", name: "Mushroom Cultivation Kits" },
          { id: "kitchen-gardening-kits", name: "Kitchen Gardening Kits" },
          { id: "terrace-gardening-kits", name: "Terrace Gardening Kits" }
        ]
      }
    ],
    comingSoon: true
  },
  {
    id: "animal-husbandry",
    name: "Animal Husbandry & Dairy",
    icon: "🐄",
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      {
        id: "cattle-feed-nutrition",
        name: "Cattle Feed & Nutrition",
        items: [
          { id: "animal-cattle-feed", name: "Cattle Feed" },
          { id: "animal-dairy-cattle-feed", name: "Dairy Cattle Feed" },
          { id: "animal-buffalo-feed", name: "Buffalo Feed" },
          { id: "animal-calf-starter-feed", name: "Calf Starter Feed" },
          { id: "animal-cattle-feed-pellets", name: "Cattle Feed Pellets" },
          { id: "animal-cattle-feed-concentrates", name: "Cattle Feed Concentrates" },
          { id: "animal-cattle-protein-supplements", name: "Protein Supplements" },
          { id: "animal-cattle-energy-supplements", name: "Energy Supplements" },
          { id: "animal-cattle-mineral-mixtures", name: "Mineral Mixtures" },
          { id: "animal-cattle-calcium-supplements", name: "Calcium Supplements" },
          { id: "animal-cattle-vitamin-supplements", name: "Vitamin Supplements" },
          { id: "animal-cattle-feed-additives", name: "Feed Additives" },
          { id: "animal-cattle-bypass-fat", name: "Bypass Fat" },
          { id: "animal-cattle-bypass-protein", name: "Bypass Protein" },
          { id: "animal-cattle-ummb", name: "Urea Molasses Mineral Blocks (UMMB)" }
        ]
      },
      {
        id: "poultry-feed-nutrition",
        name: "Poultry Feed & Nutrition",
        items: [
          { id: "animal-broiler-feed", name: "Broiler Feed" },
          { id: "animal-layer-feed", name: "Layer Feed" },
          { id: "animal-chick-starter-feed", name: "Chick Starter Feed" },
          { id: "animal-poultry-grower-feed", name: "Grower Feed" },
          { id: "animal-poultry-finisher-feed", name: "Finisher Feed" },
          { id: "animal-poultry-concentrates", name: "Poultry Concentrates" },
          { id: "animal-poultry-mineral-mixtures", name: "Poultry Mineral Mixtures" },
          { id: "animal-poultry-vitamin-supplements", name: "Poultry Vitamin Supplements" },
          { id: "animal-poultry-calcium-supplements", name: "Calcium Supplements" },
          { id: "animal-poultry-feed-additives", name: "Feed Additives" },
          { id: "animal-poultry-grit", name: "Poultry Grit" }
        ]
      },
      {
        id: "goat-sheep-feed",
        name: "Goat & Sheep Feed",
        items: [
          { id: "animal-goat-feed", name: "Goat Feed" },
          { id: "animal-sheep-feed", name: "Sheep Feed" },
          { id: "animal-kid-starter-feed", name: "Kid Starter Feed" },
          { id: "animal-lamb-starter-feed", name: "Lamb Starter Feed" },
          { id: "animal-goat-mineral-mixtures", name: "Goat Mineral Mixtures" },
          { id: "animal-goat-protein-supplements", name: "Protein Supplements" },
          { id: "animal-goat-energy-supplements", name: "Energy Supplements" },
          { id: "animal-goat-fodder-supplements", name: "Fodder Supplements" },
          { id: "animal-goat-feed-blocks", name: "Feed Blocks" }
        ]
      },
      {
        id: "animal-healthcare-veterinary",
        name: "Animal Healthcare & Veterinary Supplies",
        items: [
          { id: "veterinary-first-aid", name: "Veterinary First-Aid Supplies" },
          { id: "veterinary-wound-care", name: "Animal Wound Care Products" },
          { id: "veterinary-antiseptic-solutions", name: "Antiseptic Solutions" },
          { id: "veterinary-animal-disinfectants", name: "Animal Disinfectants" },
          { id: "veterinary-mineral-supplements", name: "Veterinary Mineral Supplements" },
          { id: "veterinary-animal-electrolytes", name: "Animal Electrolytes" },
          { id: "veterinary-diagnostic-kits", name: "Veterinary Diagnostic Kits" },
          { id: "veterinary-grooming-products", name: "Animal Grooming Products" },
          { id: "veterinary-hoof-care", name: "Hoof Care Products" },
          { id: "veterinary-udder-care", name: "Udder Care Products" }
        ]
      },
      {
        id: "dairy-farm-equipment",
        name: "Dairy Farm Equipment",
        items: [
          { id: "dairy-milking-machines", name: "Milking Machines" },
          { id: "dairy-automatic-milking", name: "Automatic Milking Systems" },
          { id: "dairy-milking-spare-parts", name: "Milking Machine Spare Parts" },
          { id: "dairy-bulk-milk-coolers", name: "Bulk Milk Coolers" },
          { id: "dairy-milk-chillers", name: "Milk Chillers" },
          { id: "dairy-milk-cans", name: "Milk Cans" },
          { id: "dairy-milk-storage-tanks", name: "Milk Storage Tanks" },
          { id: "dairy-milk-collection-equipment", name: "Milk Collection Equipment" },
          { id: "dairy-milk-pasteurizers", name: "Milk Pasteurizers" },
          { id: "dairy-milk-cream-separators", name: "Milk Cream Separators" },
          { id: "dairy-milk-testing-equipment", name: "Milk Testing Equipment" },
          { id: "dairy-lactometers", name: "Lactometers" },
          { id: "dairy-milk-analysers", name: "Milk Analysers" },
          { id: "dairy-milk-weighing-machines", name: "Milk Weighing Machines" }
        ]
      },
      {
        id: "animal-housing-infrastructure",
        name: "Animal Housing & Farm Infrastructure",
        items: [
          { id: "housing-cattle-sheds", name: "Cattle Sheds" },
          { id: "housing-poultry-sheds", name: "Poultry Sheds" },
          { id: "housing-goat-sheds", name: "Goat Sheds" },
          { id: "housing-sheep-materials", name: "Sheep Housing Materials" },
          { id: "housing-poultry-cages", name: "Poultry Cages" },
          { id: "housing-feeding-troughs", name: "Animal Feeding Troughs" },
          { id: "housing-water-troughs", name: "Water Troughs" },
          { id: "housing-flooring-mats", name: "Animal Flooring Mats" },
          { id: "housing-shed-curtains", name: "Shed Curtains" },
          { id: "housing-ventilation-fans", name: "Ventilation Fans" },
          { id: "housing-farm-fencing", name: "Farm Fencing" },
          { id: "housing-bedding-materials", name: "Animal Bedding Materials" }
        ]
      },
      {
        id: "poultry-farming-equipment",
        name: "Poultry Farming Equipment",
        items: [
          { id: "poultry-feeders", name: "Poultry Feeders" },
          { id: "poultry-drinkers", name: "Poultry Drinkers" },
          { id: "poultry-chick-feeders", name: "Chick Feeders" },
          { id: "poultry-chick-drinkers", name: "Chick Drinkers" },
          { id: "poultry-brooders", name: "Brooders" },
          { id: "poultry-egg-incubators", name: "Egg Incubators" },
          { id: "poultry-egg-trays", name: "Egg Trays" },
          { id: "poultry-egg-collection", name: "Egg Collection Equipment" },
          { id: "poultry-nest-boxes", name: "Poultry Nest Boxes" },
          { id: "poultry-cage-systems", name: "Poultry Cage Systems" },
          { id: "poultry-ventilation-equipment", name: "Ventilation Equipment" },
          { id: "poultry-cooling-systems", name: "Poultry Cooling Systems" }
        ]
      },
      {
        id: "goat-sheep-farming-equipment",
        name: "Goat & Sheep Farming Equipment",
        items: [
          { id: "goat-sheep-feeders", name: "Goat Feeders" },
          { id: "goat-sheep-sheep-feeders", name: "Sheep Feeders" },
          { id: "goat-sheep-water-troughs", name: "Water Troughs" },
          { id: "goat-sheep-identification-tags", name: "Animal Identification Tags" },
          { id: "goat-sheep-tag-applicators", name: "Tag Applicators" },
          { id: "goat-sheep-shearing-equipment", name: "Shearing Equipment" },
          { id: "goat-sheep-hoof-trimmers", name: "Hoof Trimmers" },
          { id: "goat-sheep-weighing-scales", name: "Animal Weighing Scales" },
          { id: "goat-sheep-portable-fencing", name: "Portable Fencing" },
          { id: "goat-sheep-milking-equipment", name: "Goat Milking Equipment" }
        ]
      },
      {
        id: "fodder-silage-management",
        name: "Fodder & Silage Management",
        items: [
          { id: "fodder-chaff-cutters", name: "Chaff Cutters" },
          { id: "fodder-choppers", name: "Fodder Choppers" },
          { id: "fodder-silage-bags", name: "Silage Bags" },
          { id: "fodder-silage-sheets", name: "Silage Sheets" },
          { id: "fodder-silage-covers", name: "Silage Covers" },
          { id: "fodder-hay-baling-equipment", name: "Hay Baling Equipment" },
          { id: "fodder-storage-bags", name: "Fodder Storage Bags" },
          { id: "fodder-racks", name: "Fodder Racks" },
          { id: "fodder-hay-feeders", name: "Hay Feeders" },
          { id: "fodder-processing-equipment", name: "Fodder Processing Equipment" }
        ]
      },
      {
        id: "animal-breeding-reproduction",
        name: "Animal Breeding & Reproduction Supplies",
        items: [
          { id: "breeding-ai-equipment", name: "Artificial Insemination Equipment" },
          { id: "breeding-ai-gun-accessories", name: "AI Gun Accessories" },
          { id: "breeding-semen-storage", name: "Semen Storage Equipment" },
          { id: "breeding-liquid-nitrogen", name: "Liquid Nitrogen Containers" },
          { id: "breeding-calving-assistance", name: "Calving Assistance Equipment" },
          { id: "breeding-pregnancy-testing", name: "Pregnancy Testing Equipment" },
          { id: "breeding-identification-supplies", name: "Animal Identification Supplies" },
          { id: "breeding-record-registers", name: "Breeding Record Registers" }
        ]
      },
      {
        id: "animal-grooming-handling",
        name: "Animal Grooming & Handling Equipment",
        items: [
          { id: "handling-cattle-brushes", name: "Cattle Brushes" },
          { id: "handling-animal-grooming-brushes", name: "Animal Grooming Brushes" },
          { id: "handling-hair-clippers", name: "Hair Clippers" },
          { id: "handling-hoof-trimming-tools", name: "Hoof Trimming Tools" },
          { id: "handling-restraining-equipment", name: "Animal Restraining Equipment" },
          { id: "handling-nose-rings", name: "Nose Rings" },
          { id: "handling-animal-ropes", name: "Animal Ropes" },
          { id: "handling-halters", name: "Halters" },
          { id: "handling-lead-chains", name: "Lead Chains" },
          { id: "handling-animal-weighing-scales", name: "Animal Weighing Scales" },
          { id: "handling-ear-tags", name: "Ear Tags" }
        ]
      },
      {
        id: "beekeeping-apiculture",
        name: "Beekeeping & Apiculture",
        items: [
          { id: "beekeeping-bee-boxes", name: "Bee Boxes" },
          { id: "beekeeping-beehives", name: "Beehives" },
          { id: "beekeeping-bee-frames", name: "Bee Frames" },
          { id: "beekeeping-honey-extractors", name: "Honey Extractors" },
          { id: "beekeeping-bee-veils", name: "Bee Veils" },
          { id: "beekeeping-suits", name: "Beekeeping Suits" },
          { id: "beekeeping-smokers", name: "Bee Smokers" },
          { id: "beekeeping-hive-tools", name: "Hive Tools" },
          { id: "beekeeping-honey-filters", name: "Honey Filters" },
          { id: "beekeeping-honey-containers", name: "Honey Storage Containers" }
        ]
      },
      {
        id: "pig-farming-supplies",
        name: "Pig Farming Supplies",
        items: [
          { id: "pig-feeders", name: "Pig Feeders" },
          { id: "pig-drinkers", name: "Pig Drinkers" },
          { id: "pig-housing-equipment", name: "Pig Housing Equipment" },
          { id: "piglet-feed", name: "Piglet Feed" },
          { id: "piglet-heating-equipment", name: "Piglet Heating Equipment" },
          { id: "pig-farrowing-crates", name: "Farrowing Crates" },
          { id: "pig-identification-tags", name: "Pig Identification Tags" },
          { id: "pig-farm-accessories", name: "Pig Farm Accessories" }
        ]
      },
      {
        id: "animal-waste-management",
        name: "Animal Waste Management",
        items: [
          { id: "waste-cow-dung-equipment", name: "Cow Dung Collection Equipment" },
          { id: "waste-dung-scrapers", name: "Dung Scrapers" },
          { id: "waste-biogas-accessories", name: "Biogas Plant Accessories" },
          { id: "waste-manure-systems", name: "Manure Collection Systems" },
          { id: "waste-vermicompost-beds", name: "Vermicompost Beds" },
          { id: "waste-organic-manure-equipment", name: "Organic Manure Processing Equipment" },
          { id: "waste-slurry-equipment", name: "Slurry Handling Equipment" }
        ]
      }
    ]
  },
  {
    id: "soil-testing",
    name: "Soil Testing & Agricultural Instruments",
    icon: "🧪",
    image: "/assets/images/soil-ph-meter.jpg",
    subcategories: [
      {
        id: "soil-testing-instruments",
        name: "Soil Testing Instruments",
        items: [
          { id: "soil-ph-meter", name: "Soil pH Meter" },
          { id: "soil-ec-meter", name: "Soil EC Meter" },
          { id: "soil-moisture-meter", name: "Soil Moisture Meter" },
          { id: "soil-fertility-testing-kit", name: "Soil Fertility Testing Kit" },
          { id: "soil-npk-testing-kit", name: "Soil NPK Testing Kit" },
          { id: "soil-salinity-meter", name: "Soil Salinity Meter" },
          { id: "soil-temperature-meter", name: "Soil Temperature Meter" },
          { id: "digital-soil-analyzer", name: "Digital Soil Analyzer" }
        ]
      },
      {
        id: "water-testing-instruments",
        name: "Water Testing Instruments",
        items: [
          { id: "water-ph-meter", name: "Water pH Meter" },
          { id: "water-ec-meter", name: "Water EC Meter" },
          { id: "tds-meter", name: "TDS Meter" },
          { id: "water-quality-testing-kit", name: "Water Quality Testing Kit" },
          { id: "water-hardness-testing-kit", name: "Water Hardness Testing Kit" },
          { id: "dissolved-oxygen-meter", name: "Dissolved Oxygen Meter" },
          { id: "water-salinity-meter", name: "Water Salinity Meter" }
        ]
      },
      {
        id: "weather-climate-instruments",
        name: "Weather & Climate Instruments",
        items: [
          { id: "digital-thermometer", name: "Digital Thermometer" },
          { id: "hygrometer", name: "Hygrometer" },
          { id: "digital-weather-station", name: "Digital Weather Station" },
          { id: "rain-gauge", name: "Rain Gauge" },
          { id: "anemometer", name: "Anemometer (Wind Speed Meter)" },
          { id: "wind-vane", name: "Wind Vane" },
          { id: "barometer", name: "Barometer" },
          { id: "sunshine-recorder", name: "Sunshine Recorder" }
        ]
      },
      {
        id: "plant-crop-testing-instruments",
        name: "Plant & Crop Testing Instruments",
        items: [
          { id: "leaf-area-meter", name: "Leaf Area Meter" },
          { id: "chlorophyll-meter", name: "Chlorophyll Meter" },
          { id: "spad-meter", name: "SPAD Meter" },
          { id: "plant-health-testing-kit", name: "Plant Health Testing Kit" },
          { id: "fruit-brix-meter", name: "Fruit Brix Meter" },
          { id: "fruit-firmness-tester", name: "Fruit Firmness Tester" },
          { id: "plant-grain-moisture-meter", name: "Grain Moisture Meter" },
          { id: "seed-germination-testing-kit", name: "Seed Germination Testing Kit" }
        ]
      },
      {
        id: "laboratory-equipment",
        name: "Laboratory Equipment",
        items: [
          { id: "laboratory-digital-weighing-balance", name: "Digital Weighing Balance" },
          { id: "laboratory-microscope", name: "Laboratory Microscope" },
          { id: "laboratory-centrifuge", name: "Centrifuge" },
          { id: "laboratory-hot-air-oven", name: "Hot Air Oven" },
          { id: "laboratory-magnetic-stirrer", name: "Magnetic Stirrer" },
          { id: "laboratory-glassware", name: "Laboratory Glassware" },
          { id: "laboratory-beakers-cylinders", name: "Beakers & Measuring Cylinders" },
          { id: "laboratory-pipettes-test-tubes", name: "Pipettes & Test Tubes" }
        ]
      },
      {
        id: "soil-sampling-equipment",
        name: "Soil Sampling Equipment",
        items: [
          { id: "soil-auger", name: "Soil Auger" },
          { id: "soil-sample-collection-kit", name: "Soil Sample Collection Kit" },
          { id: "soil-sampling-tube", name: "Soil Sampling Tube" },
          { id: "soil-core-sampler", name: "Soil Core Sampler" },
          { id: "soil-probe", name: "Soil Probe" },
          { id: "soil-sample-bags", name: "Soil Sample Bags" },
          { id: "soil-sampling-accessories", name: "Soil Sampling Accessories" }
        ]
      },
      {
        id: "measuring-monitoring-instruments",
        name: "Measuring & Monitoring Instruments",
        items: [
          { id: "digital-measuring-instruments", name: "Digital Measuring Instruments" },
          { id: "laser-distance-meter", name: "Laser Distance Meter" },
          { id: "measuring-tape", name: "Measuring Tape" },
          { id: "digital-vernier-caliper", name: "Digital Vernier Caliper" },
          { id: "digital-stopwatch", name: "Digital Stopwatch" },
          { id: "gps-field-measuring-device", name: "GPS Field Measuring Device" },
          { id: "handheld-data-logger", name: "Handheld Data Logger" }
        ]
      },
      {
        id: "irrigation-field-monitoring",
        name: "Irrigation & Field Monitoring Instruments",
        items: [
          { id: "tensiometer", name: "Tensiometer" },
          { id: "soil-water-potential-meter", name: "Soil Water Potential Meter" },
          { id: "digital-flow-meter", name: "Digital Flow Meter" },
          { id: "water-pressure-gauge", name: "Water Pressure Gauge" },
          { id: "irrigation-monitoring-sensors", name: "Irrigation Monitoring Sensors" },
          { id: "rainfall-monitoring-sensors", name: "Rainfall Monitoring Sensors" }
        ]
      },
      {
        id: "seed-grain-testing-instruments",
        name: "Seed & Grain Testing Instruments",
        items: [
          { id: "seed-moisture-meter", name: "Seed Moisture Meter" },
          { id: "seed-grain-moisture-meter", name: "Grain Moisture Meter" },
          { id: "seed-counter", name: "Seed Counter" },
          { id: "seed-testing-kit", name: "Seed Testing Kit" },
          { id: "seed-purity-testing-equipment", name: "Seed Purity Testing Equipment" },
          { id: "grain-quality-analyzer", name: "Grain Quality Analyzer" }
        ]
      },
      {
        id: "testing-kits-reagents",
        name: "Testing Kits & Reagents",
        items: [
          { id: "testing-soil-kits", name: "Soil Testing Kits" },
          { id: "testing-water-kits", name: "Water Testing Kits" },
          { id: "testing-npk-kits", name: "NPK Testing Kits" },
          { id: "testing-micronutrient-kits", name: "Micronutrient Testing Kits" },
          { id: "testing-soil-reagents", name: "Soil Testing Reagents" },
          { id: "testing-water-reagents", name: "Water Testing Reagents" },
          { id: "testing-lab-chemicals-solutions", name: "Laboratory Chemicals & Solutions" }
        ]
      }
    ]
  },
  {
    id: "smart-farming",
    name: "Smart Farming",
    icon: "📡",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    subcategories: [
      { id: "agricultural-drones", name: "Agricultural Drones" },
      { id: "gps-equipment", name: "GPS Equipment" },
      { id: "weather-stations", name: "Weather Stations" },
      { id: "smart-sensors", name: "Smart Sensors" },
      { id: "automated-irrigation", name: "Automated Irrigation" }
    ]
  },
  {
    id: "value-added-products",
    name: "Value-Added & Post-Harvest Foods",
    icon: "🍯",
    image: "/assets/images/amla-candy.jpg",
    subcategories: [
      { id: "mushroom-chutneys", name: "Mushroom Chutneys" },
      { id: "mushroom-confectionery", name: "Mushroom Chocolates & Snacks" },
      { id: "amla-powder", name: "Amla Powder" },
      { id: "amla-mukhwas", name: "Amla Mukhwas" },
      { id: "amla-candy", name: "Amla Candy" },
      { id: "roselle-sharbat", name: "Herbal & Fruit Sharbat" }
    ]
  }
];

window.AGRIMART_COMPANIES = [
  { id: "green-sprout", name: "Green Sprout Co.", mark: "GS", region: "Maharashtra", specialty: "Vegetable & hybrid seeds", since: "2016", about: "Sample marketplace supplier focusing on vegetable and cotton seed packets for kitchen gardens and commercial plots." },
  { id: "meadowland-seeds", name: "Meadowland Seeds", mark: "MS", region: "Punjab", specialty: "Cereal & maize seeds", since: "2012", about: "Sample marketplace supplier offering field crop seeds selected for uniform germination and seasonal sowing windows." },
  { id: "earthwise-organics", name: "Earthwise Organics", mark: "EO", region: "Karnataka", specialty: "Organic compost & bio-inputs", since: "2018", about: "Sample marketplace supplier specializing in compost blends and bio-based soil care inputs." },
  { id: "harvest-helper", name: "Harvest Helper", mark: "HH", region: "Gujarat", specialty: "Balanced NPK & micronutrients", since: "2015", about: "Sample marketplace supplier listing everyday crop nutrition mixes and liquid micronutrient blends." },
  { id: "field-and-fork", name: "Field & Fork", mark: "FF", region: "Tamil Nadu", specialty: "Hand tools & pruning gear", since: "2017", about: "Sample marketplace supplier focused on durable hand tools and pruning shears for daily farm maintenance." },
  { id: "aquaroot-supply", name: "AquaRoot Supply", mark: "AR", region: "Rajasthan", specialty: "Drip & sprinkler irrigation", since: "2014", about: "Sample marketplace supplier offering drip starter kits, hose nozzles, and rotating sprinklers for efficient watering." },
  { id: "happy-herd-goods", name: "Happy Herd Goods", mark: "HH", region: "Haryana", specialty: "Livestock nutrition & barn care", since: "2019", about: "Sample marketplace supplier providing mineral supplements and grooming supplies for animal husbandry." },
  { id: "terra-tools", name: "Terra Tools", mark: "TT", region: "Madhya Pradesh", specialty: "Sprayers & compact machinery", since: "2013", about: "Sample marketplace supplier listing manual sprayers and compact seed drills for small and medium farms." },
  { id: "agriwise-tech", name: "Agriwise Tech", mark: "AT", region: "Telangana", specialty: "Soil testing & smart sensors", since: "2020", about: "Sample marketplace supplier developing field monitoring tools such as pH meters and wireless moisture sensors." },
  { id: "cropguard", name: "CropGuard", mark: "CG", region: "Andhra Pradesh", specialty: "Neem & bio crop protection", since: "2016", about: "Sample marketplace supplier focused on botanical crop care concentrates for integrated pest routines." },
  { id: "sunfield-supply", name: "Sunfield Supply", mark: "SS", region: "Uttar Pradesh", specialty: "Mulching & nursery supplies", since: "2018", about: "Sample marketplace supplier offering UV-resistant mulch sheets and reusable seedling trays." },
  { id: "pr-pote-patil-agri", name: "P. R. Pote Patil College of Agriculture, Amravati", mark: "PP", region: "Maharashtra", specialty: "Mushroom production & post-harvest value-added foods", since: "2024", about: "Producer of chemical-free mushroom chutneys, mushroom chocolates, amla products, and flavoured roselle sharbat developed under its Mushroom Production Project and Section of Post-Harvest Technology." }
];

window.AGRIMART_REGIONS = [
  { id: "north", name: "North India (Punjab, Haryana, UP, Rajasthan)" },
  { id: "west", name: "West & Central India (Maharashtra, Gujarat, MP)" },
  { id: "south", name: "South India (Karnataka, TN, Telangana, AP)" },
  { id: "east", name: "East India (West Bengal, Bihar, Odisha)" },
  { id: "general", name: "General / Other region" }
];

window.AGRIMART_CROPS = [
  { id: "wheat", name: "Wheat", icon: "🌾" },
  { id: "rice", name: "Rice", icon: "🌱" },
  { id: "cotton", name: "Cotton", icon: "☁️" },
  { id: "tomato", name: "Tomato", icon: "🍅" },
  { id: "maize", name: "Maize", icon: "🌽" },
  { id: "soybean", name: "Soybean", icon: "🫘" },
  { id: "sugarcane", name: "Sugarcane", icon: "🎋" },
  { id: "vegetables", name: "Vegetables", icon: "🥬" }
];

window.AGRIMART_PRODUCTS = [
  {
    id: "ridge-gourd-seeds", name: "Ridge Gourd Seeds", category: "seeds", subcategory: "ridge-gourd",
    price: 89, originalPrice: 109, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/71rC5sQKyxL._AC_UF1000,1000_QL80_.jpg",
    description: "Hybrid ridge gourd seed for productive climbing vines and a reliable kitchen-garden harvest.",
    rating: 4.6, reviewCount: 64, stock: 40, isNew: true, isBestSeller: true
  },
  {
    id: "sponge-gourd-seeds", name: "Sponge Gourd Seeds", category: "seeds", subcategory: "sponge-gourd",
    price: 95, originalPrice: 120, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/48.jpg",
    description: "Sponge gourd seed for productive climbing vines and a fresh seasonal vegetable crop.",
    rating: 4.7, reviewCount: 78, stock: 36, isNew: true, isBestSeller: true
  },
  {
    id: "pointed-gourd-seeds", name: "Pointed Gourd Seeds", category: "seeds", subcategory: "pointed-gourd",
    price: 99, originalPrice: 125, companyId: "meadowland-seeds", cropIds: ["vegetables"],
    image: "/assets/images/720x1280_226429-amp-background-image-16.webp",
    description: "Pointed gourd seed for warm-season cultivation and fresh vegetable harvests.",
    rating: 4.5, reviewCount: 41, stock: 32, isNew: true, isBestSeller: false
  },
  {
    id: "capsicum-seeds", name: "Capsicum Seeds", category: "seeds", subcategory: "capsicum",
    price: 149, originalPrice: 179, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/images (1).jpeg",
    description: "Capsicum seed mix for green and colorful bell-pepper plants under open-field or protected cultivation.",
    rating: 4.8, reviewCount: 92, stock: 28, isNew: true, isBestSeller: true
  },
  {
    id: "mango-planting-material", name: "Mango Planting Material", category: "seeds", subcategory: "fruit-mango",
    price: 399, originalPrice: 449, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/images (10).jpeg",
    description: "Planting material for establishing a mango orchard, subject to variety and local nursery guidance.",
    rating: 4.6, reviewCount: 56, stock: 18, isNew: true, isBestSeller: false
  },
  {
    id: "citrus-seeds", name: "Citrus Seeds", category: "seeds", subcategory: "fruit-citrus",
    price: 179, originalPrice: 210, companyId: "green-sprout", cropIds: [],
    image: "/assets/images/images (11).jpeg",
    description: "Citrus seed selection for growing lemon and related citrus varieties.",
    rating: 4.5, reviewCount: 47, stock: 34, isNew: true, isBestSeller: false
  },
  {
    id: "custard-apple-seeds", name: "Custard Apple Seeds", category: "seeds", subcategory: "fruit-custard-apple",
    price: 129, originalPrice: 159, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/images (12).jpeg",
    description: "Custard apple seed for growers planning a subtropical fruit orchard or nursery.",
    rating: 4.4, reviewCount: 38, stock: 44, isNew: true, isBestSeller: false
  },
  {
    id: "fig-planting-material", name: "Fig Planting Material", category: "seeds", subcategory: "fruit-fig",
    price: 349, originalPrice: 399, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/images (13).jpeg",
    description: "Fig planting material for orchard or backyard fruit cultivation.",
    rating: 4.6, reviewCount: 52, stock: 24, isNew: true, isBestSeller: false
  },
  {
    id: "jackfruit-planting-material", name: "Jackfruit Planting Material", category: "seeds", subcategory: "fruit-jackfruit",
    price: 299, originalPrice: 349, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/images (14).jpeg",
    description: "Jackfruit planting material for a hardy tropical fruit tree.",
    rating: 4.5, reviewCount: 45, stock: 22, isNew: true, isBestSeller: false
  },
  {
    id: "pumpkin-seeds", name: "Pumpkin Seeds", category: "seeds", subcategory: "pumpkin",
    price: 109, originalPrice: 139, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/images (3).jpeg",
    description: "Pumpkin seed for trailing vines and a productive seasonal harvest.",
    rating: 4.6, reviewCount: 71, stock: 38, isNew: true, isBestSeller: true
  },
  {
    id: "watermelon-seeds", name: "Watermelon Seeds", category: "seeds", subcategory: "watermelon",
    price: 119, originalPrice: 149, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/images (4).jpeg",
    description: "High-quality watermelon seed selected for summer cultivation.",
    rating: 4.7, reviewCount: 83, stock: 42, isNew: true, isBestSeller: true
  },
  {
    id: "muskmelon-seeds", name: "Muskmelon Seeds", category: "seeds", subcategory: "muskmelon",
    price: 115, originalPrice: 145, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/images (5).jpeg",
    description: "Muskmelon seed for sweet, aromatic fruit in warm-season plots.",
    rating: 4.5, reviewCount: 49, stock: 39, isNew: true, isBestSeller: false
  },
  {
    id: "cabbage-seeds", name: "Cabbage Seeds", category: "seeds", subcategory: "cabbage",
    price: 99, originalPrice: 129, companyId: "meadowland-seeds", cropIds: ["vegetables"],
    image: "/assets/images/images (6).jpeg",
    description: "Cabbage seed for compact heads and reliable cool-season production.",
    rating: 4.6, reviewCount: 68, stock: 46, isNew: true, isBestSeller: true
  },
  {
    id: "dragon-fruit-planting-material", name: "Dragon Fruit Planting Material", category: "seeds", subcategory: "fruit-dragon-fruit",
    price: 449, originalPrice: 499, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/images (7).jpeg",
    description: "Dragon fruit cuttings or planting material for a climbing tropical fruit crop.",
    rating: 4.7, reviewCount: 74, stock: 20, isNew: true, isBestSeller: true
  },
  {
    id: "kiwi-planting-material", name: "Kiwi Planting Material", category: "seeds", subcategory: "fruit-kiwi",
    price: 379, originalPrice: 429, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/images (8).jpeg",
    description: "Kiwi planting material for growers with suitable cool-climate conditions.",
    rating: 4.4, reviewCount: 33, stock: 16, isNew: true, isBestSeller: false
  },
  {
    id: "avocado-planting-material", name: "Avocado Planting Material", category: "seeds", subcategory: "fruit-avocado",
    price: 499, originalPrice: 549, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/images (9).jpeg",
    description: "Avocado planting material for subtropical orchards and suitable protected gardens.",
    rating: 4.5, reviewCount: 40, stock: 15, isNew: true, isBestSeller: false
  },
  {
    id: "brinjal-seeds", name: "Brinjal Seeds", category: "seeds", subcategory: "brinjal",
    price: 89, originalPrice: 119, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/images.jpeg",
    description: "Brinjal seed for productive purple eggplant varieties.",
    rating: 4.6, reviewCount: 77, stock: 48, isNew: true, isBestSeller: true
  },
  {
    id: "chilli-seeds", name: "Chilli Seeds", category: "seeds", subcategory: "chilli",
    price: 79, originalPrice: 99, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/istockphoto-2216481504-612x612.jpg",
    description: "Chilli seed for red and green pepper varieties grown in open or protected conditions.",
    rating: 4.7, reviewCount: 105, stock: 52, isNew: true, isBestSeller: true
  },
  {
    id: "potato-seed-tubers", name: "Potato Seed Tubers", category: "seeds", subcategory: "potato-planting-tubers",
    price: 650, originalPrice: 720, companyId: "meadowland-seeds", cropIds: ["vegetables"],
    image: "/assets/images/shutterstock_145832660-copy.webp",
    description: "Potato seed tubers for field establishment, with local disease-free planting guidance.",
    rating: 4.8, reviewCount: 88, stock: 30, isNew: true, isBestSeller: true
  },
  {
    id: "bottle-gourd-seeds", name: "Bottle Gourd Seeds", category: "seeds", subcategory: "bottle-gourd",
    price: 92, originalPrice: 115, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/images (2).jpeg",
    description: "Bottle gourd seed for vigorous climbing vines and summer kitchen-garden crops.",
    rating: 4.5, reviewCount: 63, stock: 43, isNew: true, isBestSeller: false
  },
  {
    id: "guava-seeds", name: "Guava Seeds", category: "seeds", subcategory: "fruit-guava",
    price: 139, originalPrice: 169, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/714XzTzoR-L.jpg",
    description: "Guava seed for home gardens and fruit nurseries.",
    rating: 4.6, reviewCount: 58, stock: 33, isNew: true, isBestSeller: false
  },
  {
    id: "grape-planting-material", name: "Grape Planting Material", category: "seeds", subcategory: "fruit-grapes",
    price: 449, originalPrice: 499, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/71MbK2pKqDL._AC_UF1000,1000_QL80_.jpg",
    description: "Grape planting material for trellis-based vineyard establishment.",
    rating: 4.7, reviewCount: 66, stock: 19, isNew: true, isBestSeller: true
  },
  {
    id: "pomegranate-planting-material", name: "Pomegranate Planting Material", category: "seeds", subcategory: "fruit-pomegranate",
    price: 399, originalPrice: 459, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/bhagwapomegranate_anar_liveplant_organicbazar.jpg",
    description: "Pomegranate planting material for orchards and well-drained grow plots.",
    rating: 4.8, reviewCount: 91, stock: 21, isNew: true, isBestSeller: true
  },
  {
    id: "papaya-seeds", name: "Papaya Seeds", category: "seeds", subcategory: "fruit-papaya",
    price: 149, originalPrice: 179, companyId: "green-sprout", cropIds: [],
    image: "/assets/images/rn-image_picker_lib_temp_68579d65-b3ea-49c0-bab8-d5c6383f8362_2048x.webp",
    description: "Papaya seed for warm-climate orchards and productive home cultivation.",
    rating: 4.7, reviewCount: 80, stock: 45, isNew: true, isBestSeller: true
  },
  {
    id: "snake-gourd-seeds", name: "Snake Gourd Seeds", category: "seeds", subcategory: "snake-gourd",
    price: 88, originalPrice: 110, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/snake-gourds.webp",
    description: "Snake gourd seed for vigorous climbing vines and tender seasonal fruit.",
    rating: 4.5, reviewCount: 42, stock: 41, isNew: true, isBestSeller: false
  },
  {
    id: "tomato-seeds-local", name: "Tomato Seeds", category: "seeds", subcategory: "tomato",
    price: 99, originalPrice: 129, companyId: "green-sprout", cropIds: ["tomato", "vegetables"],
    image: "/assets/images/tomatoes-tomato-plant-Fruit-vegetable.webp",
    description: "Tomato seed for red and green harvest stages across open-field and protected cultivation.",
    rating: 4.8, reviewCount: 119, stock: 50, isNew: true, isBestSeller: true
  },
  {
    id: "bitter-gourd-seeds", name: "Bitter Gourd Seeds", category: "seeds", subcategory: "bitter-gourd",
    price: 89, originalPrice: 109, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/Bitter_Gourd_Karela_Seeds_Hybrid_Long.webp",
    description: "Hybrid bitter gourd seed for climbing vines and a reliable vegetable harvest.",
    rating: 4.6, reviewCount: 69, stock: 47, isNew: true, isBestSeller: true
  },
  {
    id: "ash-gourd-seeds", name: "Ash Gourd Seeds", category: "seeds", subcategory: "ash-gourd",
    price: 95, originalPrice: 119, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/ash-gourd-2-1-1787563155816-compressed.jpg",
    description: "Ash gourd seed for large trailing vines and long-season cultivation.",
    rating: 4.5, reviewCount: 51, stock: 39, isNew: true, isBestSeller: false
  },
  {
    id: "passion-fruit-seeds", name: "Passion Fruit Seeds", category: "seeds", subcategory: "fruit-passion-fruit",
    price: 189, originalPrice: 229, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/71-aRyNpOlL._AC_UF1000,1000_QL80_.jpg",
    description: "Passion fruit seed for supported vines and subtropical fruit cultivation.",
    rating: 4.6, reviewCount: 44, stock: 26, isNew: true, isBestSeller: false
  },
  {
    id: "sapota-seeds", name: "Sapota Seeds", category: "seeds", subcategory: "fruit-sapota",
    price: 169, originalPrice: 199, companyId: "meadowland-seeds", cropIds: [],
    image: "/assets/images/71cDwaIpNJL._AC_UF1000,1000_QL80_.jpg",
    description: "Sapota seed for tropical fruit orchard and nursery planning.",
    rating: 4.5, reviewCount: 37, stock: 29, isNew: true, isBestSeller: false
  },
  {
    id: "strawberry-planting-material", name: "Strawberry Planting Material", category: "seeds", subcategory: "fruit-strawberry",
    price: 349, originalPrice: 399, companyId: "green-sprout", cropIds: ["vegetables"],
    image: "/assets/images/71-5edewxeL._AC_UF1000,1000_QL80_.jpg",
    description: "Strawberry planting material for beds, containers, and protected cultivation.",
    rating: 4.8, reviewCount: 97, stock: 25, isNew: true, isBestSeller: true
  },
  {
    id: "heritage-tomato-seeds", name: "Heritage Tomato Seeds", category: "seeds", subcategory: "tomato",
    price: 249, originalPrice: 299, companyId: "green-sprout", cropIds: ["tomato", "vegetables"],
    image: "/assets/images/heritage-tomato-seeds.jpg",
    description: "Heirloom non-GMO tomato seeds (2 g kraft pouch) selected for rich flavor and reliable harvests in home or market gardens. Organically grown; store in a cool, dry place.",
    rating: 4.7, reviewCount: 128, stock: 42, isNew: false, isBestSeller: true
  },
  {
    id: "golden-harvest-wheat", name: "Golden Harvest Wheat Seeds", category: "seeds", subcategory: "cereal-seeds",
    price: 560, originalPrice: 620, companyId: "meadowland-seeds", cropIds: ["wheat"],
    image: "/assets/images/golden-harvest-wheat.jpg",
    description: "Certified high-germination premium wheat seeds (5 lbs / 2.26 kg burlap sack) selected for uniform emergence and a strong crop. Store in a cool, dry place until sowing.",
    rating: 4.8, reviewCount: 96, stock: 85, isNew: false, isBestSeller: true
  },
  {
    id: "hybrid-maize-seeds", name: "Hybrid Maize Seeds", category: "seeds", subcategory: "hybrid-seeds",
    price: 720, originalPrice: 840, companyId: "meadowland-seeds", cropIds: ["maize"],
    image: "/assets/images/hybrid-maize-seeds.jpg",
    description: "Certified high-yield, disease-resistant hybrid maize seed (10 kg bag) for a uniform stand. Treated seed—for sowing only, not for food, feed, or oil.",
    rating: 4.6, reviewCount: 73, stock: 54, isNew: true, isBestSeller: true
  },
  {
    id: "organic-compost-blend", name: "Organic Compost Blend", category: "fertilizers",
    price: 399, originalPrice: 450, companyId: "earthwise-organics", cropIds: ["vegetables", "tomato"],
    subcategory: "compost",
    image: "/assets/images/organic-compost-blend.jpg",
    description: "100% natural, nutrient-rich organic compost blend (10 kg bag) enriched with humus and beneficial microbes to improve soil structure and support healthy vegetables, flowers, and crops.",
    rating: 4.9, reviewCount: 211, stock: 30, isNew: false, isBestSeller: true
  },
  {
    id: "balanced-crop-nutrients", name: "Balanced NPK Crop Nutrients", category: "fertilizers", subcategory: "npk-fertilizers",
    price: 675, originalPrice: 760, companyId: "harvest-helper", cropIds: ["wheat", "rice", "maize"],
    image: "/assets/images/balanced-crop-nutrients.jpg",
    description: "All-purpose water-soluble NPK 19-19-19 crop nutrient formula (10 kg bag) designed for rapid absorption and balanced plant nutrition across field and garden crops. Follow package directions.",
    rating: 4.5, reviewCount: 64, stock: 26, isNew: false, isBestSeller: true
  },
  {
    id: "bio-growth-tonic", name: "Bio-Growth Soil Tonic", category: "fertilizers", subcategory: "biofertilizers",
    price: 345, originalPrice: 399, companyId: "earthwise-organics", cropIds: ["vegetables", "tomato"],
    image: "/assets/images/bio-growth-tonic.jpg",
    description: "Natural bio-stimulant and soil energizer (1 Liter) enriched with seaweed extract and humic acids to promote root mass and improve nutrient uptake.",
    rating: 4.4, reviewCount: 38, stock: 19, isNew: true, isBestSeller: false
  },
  {
    id: "neem-crop-care", name: "Neem Crop Care Concentrate", category: "crop-protection", subcategory: "biopesticides",
    price: 285, originalPrice: 330, companyId: "cropguard", cropIds: ["cotton", "vegetables"],
    image: "/assets/images/neem-crop-care.jpg",
    description: "100% pure cold-pressed neem oil concentrate (500 ml) for natural broad-spectrum crop protection and insect repellent use. Read the label carefully and follow local guidance before application.",
    rating: 4.3, reviewCount: 51, stock: 33, isNew: false, isBestSeller: false
  },
  {
    id: "field-spray-pump", name: "FieldPro Manual Sprayer", category: "machinery", subcategory: "sprayers-manual",
    price: 1890, originalPrice: 2190, companyId: "terra-tools", cropIds: ["cotton", "vegetables"],
    image: "/assets/images/field-spray-pump.jpg",
    description: "Heavy-duty 16L backpack manual sprayer with pressure chamber system, ergonomic padded straps, spray lance, and adjustable brass nozzle for small and medium plots.",
    rating: 4.6, reviewCount: 89, stock: 14, isNew: true, isBestSeller: true
  },
  {
    id: "drip-irrigation-kit", name: "Drip Irrigation Starter Kit", category: "irrigation", subcategory: "drip-irrigation-kits",
    price: 1299, originalPrice: 1499, companyId: "aquaroot-supply", cropIds: ["tomato", "vegetables"],
    image: "/assets/images/drip-irrigation-kit.jpg",
    description: "Complete gravity and pressure drip irrigation starter kit covering up to 500 sq ft. Includes 1/2-inch main tubing, 1/4-inch distribution tubing, drippers, emitters, connectors, and timer.",
    rating: 4.7, reviewCount: 117, stock: 23, isNew: false, isBestSeller: true
  },
  {
    id: "farm-hose-nozzle", name: "Adjustable Farm Hose Nozzle", category: "irrigation", subcategory: "micro-pipe-fittings",
    price: 325, originalPrice: 390, companyId: "aquaroot-supply", cropIds: ["vegetables"],
    image: "/assets/images/farm-hose-nozzle.jpg",
    description: "Heavy-duty adjustable brass and metal hose nozzle with ergonomic green grip and multiple spray settings (jet, shower, flat, cone, mist) for everyday watering and cleaning.",
    rating: 4.2, reviewCount: 44, stock: 56, isNew: false, isBestSeller: false
  },
  {
    id: "field-hand-tool-set", name: "Field Hand Tool Set", category: "tools", subcategory: "digging-hand-cultivators",
    price: 890, originalPrice: 1050, companyId: "field-and-fork", cropIds: ["vegetables", "tomato"],
    image: "/assets/images/field-hand-tool-set.jpg",
    description: "5-piece farm and garden hand tool set in a roll-up green canvas bag, featuring a measured transplanter trowel, digging trowel, hand fork, hand hoe, weeder, and wooden plant labels.",
    rating: 4.8, reviewCount: 142, stock: 18, isNew: false, isBestSeller: true
  },
  {
    id: "stainless-pruning-shears", name: "Stainless Pruning Shears", category: "tools", subcategory: "pruning-bypass-pruners",
    price: 475, originalPrice: 540, companyId: "field-and-fork", cropIds: ["tomato", "vegetables"],
    image: "/assets/images/stainless-pruning-shears.jpg",
    description: "Stainless steel bypass pruning shears with non-slip ergonomic green handles, coiled return spring, and durable carry holster for shaping plants and trimming small branches. Clean and dry after use.",
    rating: 4.5, reviewCount: 67, stock: 31, isNew: false, isBestSeller: false
  },
  {
    id: "mulch-sheet-roll", name: "UV-Resistant Mulch Sheet", category: "farm-supplies", subcategory: "mulch-white-black-film",
    price: 1150, originalPrice: 1320, companyId: "sunfield-supply", cropIds: ["tomato", "vegetables"],
    image: "/assets/images/mulch-sheet-roll.jpg",
    description: "Premium agricultural-grade 25-micron UV-stabilized black mulch sheet roll (1.2 m × 400 m / 4 ft × 1312 ft) for weed suppression, moisture retention, and soil warming.",
    rating: 4.4, reviewCount: 52, stock: 20, isNew: true, isBestSeller: false
  },
  {
    id: "nursery-tray-set",
    name: "Reusable Nursery Tray Set", category: "farm-supplies", subcategory: "nursery-seedling-trays",
    price: 240, originalPrice: 295, companyId: "sunfield-supply", cropIds: ["vegetables"],
    image: "/assets/images/nursery-tray-set.jpg",
    description: "Heavy-duty UV-stabilized reusable black seedling trays with matching base tray for starting vegetables and flowers before transplanting.",
    rating: 4.3, reviewCount: 35, stock: 48, isNew: false, isBestSeller: false
  },
  {
    id: "livestock-mineral-mix", name: "Livestock Mineral Mix", category: "animal-husbandry", subcategory: "animal-cattle-mineral-mixtures",
    price: 740, originalPrice: 820, companyId: "happy-herd-goods", cropIds: [],
    image: "/assets/images/livestock-mineral-mix.jpg",
    description: "Balanced mineral supplement (25 kg bag) for cattle, sheep, and goats, fortified with calcium, phosphorus, zinc, and essential trace minerals to support milk yield, growth, and immunity. Follow the label and consult your veterinarian.",
    rating: 4.6, reviewCount: 81, stock: 25, isNew: false, isBestSeller: true
  },
  {
    id: "barn-care-brush", name: "Everyday Barn Care Brush", category: "animal-husbandry", subcategory: "handling-cattle-brushes",
    price: 290, originalPrice: 340, companyId: "happy-herd-goods", cropIds: [],
    image: "/assets/images/barn-care-brush.jpg",
    description: "Heavy-duty wooden barn and livestock grooming brush with natural dense bristles and leather wrist strap for routine animal care and comfort.",
    rating: 4.4, reviewCount: 29, stock: 37, isNew: false, isBestSeller: false
  },
  {
    id: "soil-ph-meter", name: "Pocket Soil pH Meter", category: "soil-testing", subcategory: "soil-ph-meter",
    price: 980, originalPrice: 1190, companyId: "agriwise-tech", cropIds: ["wheat", "rice", "tomato"],
    image: "/assets/images/soil-ph-meter.jpg",
    description: "Digital pocket soil pH meter with ATC (automatic temperature compensation), LCD pH and °C display, hold/calibration controls, protective cap, carry pouch, and pH 4.01 & pH 7.00 calibration buffer packets.",
    rating: 4.5, reviewCount: 43, stock: 16, isNew: true, isBestSeller: false
  },
  {
    id: "smart-field-sensor", name: "Smart Field Moisture Sensor", category: "smart-farming", subcategory: "smart-sensors",
    price: 2490, originalPrice: 2890, companyId: "agriwise-tech", cropIds: ["cotton", "sugarcane"],
    image: "/assets/images/smart-field-sensor.jpg",
    description: "Solar-powered IP67 waterproof wireless soil moisture and temperature probe with 10/20/30 cm depth markers, external LoRaWAN/Bluetooth antenna, and mounting bracket for remote field monitoring.",
    rating: 4.2, reviewCount: 22, stock: 8, isNew: true, isBestSeller: false
  },
  {
    id: "compact-seed-drill", name: "Compact Seed Drill", category: "machinery", subcategory: "sowing-seed-drills",
    price: 8650, originalPrice: 9400, companyId: "terra-tools", cropIds: ["wheat", "rice"],
    image: "/assets/images/compact-seed-drill.jpg",
    description: "6-row tractor-mounted precision compact seed drill with seed hopper, disc openers, and hitch frame for steady seed placement across small and medium plots. Check compatibility before purchase.",
    rating: 4.3, reviewCount: 19, stock: 5, isNew: true, isBestSeller: false
  },
  {
    id: "sprinkler-head-set", name: "Rotating Sprinkler Head Set", category: "irrigation", subcategory: "sprinkler-rotating",
    price: 640, originalPrice: 760, companyId: "aquaroot-supply", cropIds: ["wheat", "vegetables"],
    image: "/assets/images/sprinkler-head-set.jpg",
    description: "Set of heavy-duty brass rotating impact sprinkler heads with metal ground spike, brass quick connectors, and thread seal tape for flexible watering layouts across your farm.",
    rating: 4.4, reviewCount: 47, stock: 28, isNew: false, isBestSeller: false
  },
  {
    id: "cotton-hybrid-seeds", name: "Cotton Hybrid Seeds", category: "seeds", subcategory: "hybrid-seeds",
    price: 880, originalPrice: 990, companyId: "green-sprout", cropIds: ["cotton"],
    image: "/assets/images/cotton-hybrid-seeds.jpg",
    description: "High-yield hybrid cotton seeds (450 g resealable pouch). Follow regional recommendations and packet instructions for sowing.",
    rating: 4.6, reviewCount: 57, stock: 22, isNew: true, isBestSeller: false
  },
  {
    id: "vegetable-seed-collection", name: "Seasonal Vegetable Seed Collection", category: "seeds", subcategory: "vegetable-seeds",
    price: 520, originalPrice: 640, companyId: "green-sprout", cropIds: ["tomato", "vegetables"],
    image: "/assets/images/vegetable-seed-collection.jpg",
    description: "Curated box of 12 essential heirloom & non-GMO vegetable seed packets including carrot, spinach, radish, cucumber, lettuce, bell pepper, tomato, and zucchini for kitchen or market gardens.",
    rating: 4.7, reviewCount: 103, stock: 61, isNew: false, isBestSeller: true
  },
  {
    id: "liquid-micronutrient-mix", name: "Liquid Micronutrient Mix", category: "fertilizers",
    price: 430, originalPrice: 510, companyId: "harvest-helper", cropIds: ["rice", "wheat"],
    subcategory: "multi-micronutrient-mixtures",
    image: "/assets/images/liquid-micronutrient-mix.jpg",
    description: "High-absorption liquid trace element complex (1 Liter) containing Fe, Zn, Mn, B, Cu, Mo, and Mg for foliar and soil application to prevent nutrient deficiencies and enhance crop vigor. Apply as directed.",
    rating: 4.1, reviewCount: 31, stock: 17, isNew: false, isBestSeller: false
  },
  {
    id: "mushroom-shengdana-chutney", name: "Mushroom - Shengdana (Peanut) Chutney", category: "value-added-products",
    subcategory: "mushroom-chutneys",
    price: 120, originalPrice: 120, companyId: "pr-pote-patil-agri", cropIds: [],
    image: "/assets/images/mushroom-shengdana-chutney.jpg",
    description: "Chemical-free mushroom and peanut (shengdana) chutney crafted under the Mushroom Production Project at P. R. Pote Patil College of Agriculture, Amravati. 100% natural, protein-rich, heart-friendly, and made for a nutritious homemade taste.",
    rating: 4.7, reviewCount: 18, stock: 30, isNew: true, isBestSeller: false
  },
  {
    id: "mushroom-moringa-chutney", name: "Mushroom - Moringa Chutney", category: "value-added-products",
    subcategory: "mushroom-chutneys",
    price: 140, originalPrice: 140, companyId: "pr-pote-patil-agri", cropIds: [],
    image: "/assets/images/mushroom-moringa-chutney.jpg",
    description: "Chemical-free mushroom and moringa leaf chutney crafted under the Mushroom Production Project at P. R. Pote Patil College of Agriculture, Amravati. 100% natural, light, nutritious, and helps support immunity with a homemade taste.",
    rating: 4.8, reviewCount: 22, stock: 25, isNew: true, isBestSeller: false
  },
  {
    id: "mushroom-til-chutney", name: "Mushroom - Til (Sesame) Chutney", category: "value-added-products",
    subcategory: "mushroom-chutneys",
    price: 130, originalPrice: 130, companyId: "pr-pote-patil-agri", cropIds: [],
    image: "/assets/images/mushroom-til-chutney.jpg",
    description: "Chemical-free mushroom and sesame (til) chutney crafted under the Mushroom Production Project at P. R. Pote Patil College of Agriculture, Amravati. 100% natural, heart-friendly, and supports immunity with a wholesome homemade taste.",
    rating: 4.6, reviewCount: 16, stock: 28, isNew: true, isBestSeller: false
  },
  {
    id: "mushroom-chocolate", name: "Mushroom Chocolate (Pack of 10)", category: "value-added-products",
    subcategory: "mushroom-confectionery",
    price: 100, originalPrice: 100, companyId: "pr-pote-patil-agri", cropIds: [],
    image: "/assets/images/mushroom-chocolate.jpg",
    description: "Pack of 10 mushroom chocolates (₹100 per pack) developed by P. R. Pote Patil College of Agriculture, Amravati.",
    rating: 4.8, reviewCount: 29, stock: 40, isNew: true, isBestSeller: true
  },
  {
    id: "amla-powder", name: "Amla Powder (100 g)", category: "value-added-products",
    subcategory: "amla-powder",
    price: 50, originalPrice: 50, companyId: "pr-pote-patil-agri", cropIds: [],
    image: "/assets/images/amla-powder.jpg",
    description: "100 g pouch of Amla Powder manufactured by the Section of Post-Harvest Technology, P. R. Pote Patil College of Agriculture, Amravati (Mfd: Dec 2026). Rich in antioxidants, boosts immunity, supports digestion, and promotes healthy hair and skin.",
    rating: 4.7, reviewCount: 24, stock: 50, isNew: true, isBestSeller: false
  },
  {
    id: "ruby-rasa-roselle-sharbat", name: "Ruby Rasa Flavoured Roselle Sharbat (200 ml)", category: "value-added-products",
    subcategory: "roselle-sharbat",
    price: 40, originalPrice: 40, companyId: "pr-pote-patil-agri", cropIds: [],
    image: "/assets/images/ruby-rasa-roselle-sharbat.jpg",
    description: "200 ml bottle of Ruby Rasa flavoured roselle sharbat prepared by P. R. Pote Patil College of Agriculture, Amravati. Serve chilled for a refreshing traditional hibiscus drink.",
    rating: 4.6, reviewCount: 19, stock: 45, isNew: true, isBestSeller: false
  },
  {
    id: "amla-mukhwas", name: "Amla Mukhwas (50 g) – Tulsi, Pudina & Beetroot", category: "value-added-products",
    subcategory: "amla-mukhwas",
    price: 25, originalPrice: 25, companyId: "pr-pote-patil-agri", cropIds: [],
    image: "/assets/images/amla-mukhwas.jpg",
    description: "50 g pack of Amla Mukhwas (Tulsi, Pudina, and Beetroot flavours) manufactured by the Section of Post-Harvest Technology, P. R. Pote Patil College of Agriculture, Amravati. Rich in Vitamin C, boosts immunity, aids digestion, and is naturally refreshing.",
    rating: 4.7, reviewCount: 31, stock: 60, isNew: true, isBestSeller: false
  },
  {
    id: "amla-candy", name: "Amla Candy (250 g)", category: "value-added-products",
    subcategory: "amla-candy",
    price: 120, originalPrice: 120, companyId: "pr-pote-patil-agri", cropIds: [],
    image: "/assets/images/amla-candy.jpg",
    description: "250 g pack of sweetened Amla Candy manufactured by the Section of Post-Harvest Technology, P. R. Pote Patil College of Agriculture, Amravati (Mfd: Dec 2026). Rich in Vitamin C, boosts immunity, aids digestion, and naturally refreshing.",
    rating: 4.9, reviewCount: 37, stock: 35, isNew: true, isBestSeller: true
  }
];

window.AGRIMART_REVIEWS = [
  { name: "Ramesh P.", location: "Nashik, Maharashtra", rating: 5, quote: "Found the drip kit I needed and could compare options from different suppliers in one place." },
  { name: "Meena S.", location: "Mysuru, Karnataka", rating: 5, quote: "The seed categories are easy to browse. I like seeing the company and product details up front." },
  { name: "Arjun K.", location: "Indore, Madhya Pradesh", rating: 4, quote: "A simple way to discover useful farm supplies without visiting several shops." }
];

// Government scheme references are limited to official sources.
// Details that cannot be verified in the source are intentionally marked unavailable.
window.AGRIMART_SCHEMES = [
  {
    id: "pm-kisan",
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    category: "farmer-support",
    categoryName: "Farmer Support",
    summary: "Central Sector scheme providing income support to eligible landholding farmer families through direct bank transfer.",
    eligibleAudience: "Landholding farmer families; exclusion categories and verification requirements apply.",
    country: "India",
    location: "India — implementation and verification may involve State or Union Territory authorities",
    states: [],
    applicationUrl: "https://pmkisan.gov.in/",
    sourceUrl: "https://agriwelfare.gov.in/offerings/schemes-services/pm-kisan",
    lastVerified: "2026-12-25"
  },
  {
    id: "pmfby",
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    category: "crop-insurance",
    categoryName: "Crop Insurance",
    summary: "A Government-sponsored crop insurance scheme that provides a common platform for farmers and participating insurance stakeholders.",
    eligibleAudience: "Eligible farmers for notified crops and seasons; final terms vary by State and crop.",
    country: "India",
    location: "India — State-wise implementation and crop notifications apply",
    states: [],
    applicationUrl: "https://www.pmfby.gov.in/",
    sourceUrl: "https://www.pmfby.gov.in/",
    lastVerified: "2026-12-25"
  },
  {
    id: "pm-kusum",
    name: "PM-KUSUM",
    category: "irrigation",
    categoryName: "Irrigation",
    summary: "National solar-pump and farm solarization scheme for the de-dieselisation of the farm sector.",
    eligibleAudience: "Farmers applying through designated State implementing departments; component and terms vary.",
    country: "India",
    location: "India — implemented through State Government departments",
    states: [],
    applicationUrl: "https://pmkusum.mnre.gov.in/",
    sourceUrl: "https://pmkusum.mnre.gov.in/landing.htm",
    lastVerified: "2026-12-25"
  },
  {
    id: "smam",
    name: "Sub-Mission on Agricultural Mechanization (SMAM)",
    category: "farm-machinery",
    categoryName: "Farm Machinery",
    summary: "Provides official information on agricultural machinery assistance, including individual ownership and custom-hiring components.",
    eligibleAudience: "Eligible farmers and institutions; individual benefit conditions are defined in State implementation guidelines.",
    country: "India",
    location: "India — State annual action plans and implementing rules apply",
    states: [],
    applicationUrl: "https://agrimachinery.nic.in/",
    sourceUrl: "https://agrimachinery.nic.in/Files/Guidelines/SMAM_2026.pdf",
    lastVerified: "2026-12-25"
  },
  {
    id: "soil-health-card",
    name: "Soil Health Card",
    category: "organic-farming",
    categoryName: "Organic & Soil Health",
    summary: "Official digital service for soil and nutrient information managed through State Agricultural Departments.",
    eligibleAudience: "Farmers participating through State or district soil-testing services.",
    country: "India",
    location: "India — data and testing services are managed by State Agricultural Departments",
    states: [],
    applicationUrl: "https://www.soilhealth.dac.gov.in/soilhealthcard",
    sourceUrl: "https://soilhealth.dac.gov.in/",
    lastVerified: "2026-12-25"
  },
  {
    id: "pmksy",
    name: "Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)",
    category: "irrigation",
    categoryName: "Irrigation",
    summary: "National programme focused on expanding irrigation coverage and improving water-use efficiency.",
    eligibleAudience: "Eligible farmers through State implementing authorities; component-level eligibility is unavailable here.",
    country: "India",
    location: "India — component implementation and State rules apply",
    states: [],
    applicationUrl: "https://www.pmksy.gov.in/",
    sourceUrl: "https://pmksy.mowr.gov.in/",
    lastVerified: "2026-12-25"
  }
];

// Demo-only sample crop calendar data. Always advise verifying dates with local agricultural extension services.
window.AGRIMART_SAMPLE_CROP_CALENDAR = {
  wheat: {
    season: "Rabi (cool season)",
    regionNotes: {
      north: "Ideal sowing window is typically early to late November after paddy harvest.",
      west: "Moderate winter sowing generally runs November to early December with timely irrigation.",
      south: "Suited to cooler elevated pockets; verify local variety recommendations before sowing.",
      east: "Late November sowing is common once monsoon soil moisture settles.",
      general: "Cool-season crop; adjust sowing dates to local temperature onset."
    },
    stages: [
      { stage: "Field prep & sowing", months: "Oct – Nov", task: "Prepare fine seedbed, check soil pH, and sow quality cereal seeds with basal nutrition.", categories: ["seeds", "soil-testing", "machinery"] },
      { stage: "Crown root & vegetative growth", months: "Dec – Jan", task: "Schedule first irrigation around 3 weeks after sowing; monitor weed pressure and apply balanced NPK as directed.", categories: ["irrigation", "fertilizers"] },
      { stage: "Flowering & grain filling", months: "Feb – Mar", task: "Maintain steady moisture during heading and watch leaves for early nutrient deficiencies.", categories: ["irrigation", "fertilizers", "crop-protection"] },
      { stage: "Harvest & storage", months: "Mar – Apr", task: "Harvest when grains are dry and store in cool, moisture-protected bags.", categories: ["tools", "farm-supplies"] }
    ]
  },
  rice: {
    season: "Kharif (monsoon) / regional Rabi",
    regionNotes: {
      north: "Nursery sowing often begins May–June with transplanting in June–July.",
      west: "Onset of monsoon typically guides transplanting in coastal and irrigated belts.",
      south: "Supports multiple regional windows (Kharif/Rabi) depending on water availability.",
      east: "Main Kharif crop starts with pre-monsoon showers in May–June.",
      general: "Ensure dependable water management and check regional nursery guidelines."
    },
    stages: [
      { stage: "Nursery & land prep", months: "May – Jun", task: "Raise healthy seedlings and level puddled beds for uniform water depth.", categories: ["seeds", "farm-supplies", "soil-testing"] },
      { stage: "Transplanting & tillering", months: "Jul – Aug", task: "Maintain shallow water levels and support tillering with recommended nutrients and micronutrients.", categories: ["fertilizers", "irrigation"] },
      { stage: "Panicle & flowering", months: "Sep – Oct", task: "Avoid moisture stress during flowering and scout routinely for common pests.", categories: ["crop-protection", "smart-farming"] },
      { stage: "Harvest & drying", months: "Oct – Nov", task: "Drain fields before harvest and dry grain properly prior to storage.", categories: ["tools", "farm-supplies"] }
    ]
  },
  cotton: {
    season: "Kharif (warm season)",
    regionNotes: {
      north: "Irrigated sowing commonly begins April–May before peak summer heat.",
      west: "Rainfed and irrigated sowing usually aligns with June monsoon arrival.",
      south: "Red and black soil belts vary from May–August based on local rainfall.",
      east: "Limited acreage; check local extension advice for drainage and pest management.",
      general: "Warm-season crop requiring good drainage and regular pest scouting."
    },
    stages: [
      { stage: "Sowing & establishment", months: "May – Jun", task: "Sow hybrid seeds at recommended spacing in well-drained soil.", categories: ["seeds", "machinery"] },
      { stage: "Vegetative growth", months: "Jul – Aug", task: "Scout for sucking pests using preventive routines and keep rows weed-free.", categories: ["crop-protection", "tools"] },
      { stage: "Flowering & boll development", months: "Sep – Oct", task: "Monitor soil moisture closely and manage boll load with steady nutrition.", categories: ["smart-farming", "fertilizers", "irrigation"] },
      { stage: "Picking", months: "Nov – Jan", task: "Pick clean, dry bolls in staggered rounds and keep fibers free of debris.", categories: ["farm-supplies"] }
    ]
  },
  tomato: {
    season: "Multi-season (mild temperatures)",
    regionNotes: {
      north: "Autumn-winter and spring-summer crops avoid extreme frost and peak heat.",
      west: "Popular across Kharif, Rabi, and summer cycles with drip irrigation and mulching.",
      south: "Moderate climate supports nearly year-round staggered nursery plantings.",
      east: "Winter season generally yields the most consistent fruit set.",
      general: "Start in reusable nursery trays and protect root moisture with mulch."
    },
    stages: [
      { stage: "Nursery sowing", months: "Weeks 1 – 4", task: "Start seeds in nursery trays with clean media and consistent gentle moisture.", categories: ["seeds", "farm-supplies"] },
      { stage: "Transplanting & staking", months: "Weeks 5 – 8", task: "Lay UV-resistant mulch, install drip lines, and transplant hardened seedlings.", categories: ["irrigation", "farm-supplies", "fertilizers"] },
      { stage: "Flowering & fruiting", months: "Weeks 9 – 14", task: "Keep watering steady to prevent cracking; prune side shoots and monitor leaves.", categories: ["tools", "crop-protection", "fertilizers"] },
      { stage: "Harvesting", months: "Weeks 15 – 20", task: "Pick at desired color stage using clean shears and handle gently.", categories: ["tools"] }
    ]
  },
  maize: {
    season: "Kharif (primary) / Rabi in mild belts",
    regionNotes: {
      north: "Kharif sowing starts with early monsoon rains in June–July.",
      west: "Well-drained soils support both Kharif and irrigated Rabi crops.",
      south: "Often grown in Kharif and Rabi cycles with strong moisture management.",
      east: "Rabi maize is widely grown alongside main monsoon plantings.",
      general: "Avoid waterlogging during early emergence and tasseling stages."
    },
    stages: [
      { stage: "Seedbed & sowing", months: "Jun – Jul", task: "Sow hybrid maize seeds into moist, well-drained soil at even depth.", categories: ["seeds", "machinery"] },
      { stage: "Knee-high growth", months: "Jul – Aug", task: "Apply split nutrition per label guidance and keep root zones aerated.", categories: ["fertilizers", "tools"] },
      { stage: "Tasseling & silking", months: "Aug – Sep", task: "Ensure timely irrigation during the critical pollination window.", categories: ["irrigation", "smart-farming"] },
      { stage: "Harvest", months: "Sep – Oct", task: "Harvest once husks dry and kernels reach firm maturity.", categories: ["tools", "farm-supplies"] }
    ]
  },
  soybean: {
    season: "Kharif (monsoon)",
    regionNotes: {
      north: "Best sown early in the monsoon window in well-drained loam.",
      west: "Central India (MP, Maharashtra) is the primary belt; sow after reliable monsoon onset.",
      south: "Check drainage carefully on heavy soils during intense rainfall spells.",
      east: "Choose shorter-duration varieties suited to regional humidity.",
      general: "Ensure good drainage and avoid deep sowing in crust-prone soils."
    },
    stages: [
      { stage: "Prep & sowing", months: "Jun – Jul", task: "Check soil pH and sow promptly once adequate monsoon moisture arrives.", categories: ["seeds", "soil-testing"] },
      { stage: "Vegetative cover", months: "Jul – Aug", task: "Manage early weeds and watch closely for leaf-eating pests.", categories: ["crop-protection", "tools"] },
      { stage: "Pod filling", months: "Aug – Sep", task: "Maintain steady moisture if dry spells occur during pod development.", categories: ["irrigation", "fertilizers"] },
      { stage: "Harvest", months: "Oct", task: "Harvest promptly when pods turn brown to minimize shattering loss.", categories: ["tools", "farm-supplies"] }
    ]
  },
  sugarcane: {
    season: "Long-duration (annual)",
    regionNotes: {
      north: "Spring (Feb–Mar) and autumn planting windows are common.",
      west: "Seasonal (Jan–Feb) and pre-seasonal cycles thrive with drip fertigation.",
      south: "Main planting generally occurs Dec–Feb with steady irrigation.",
      east: "Focus on good drainage before the peak monsoon period.",
      general: "Long-duration crop that benefits greatly from soil moisture sensors and drip lines."
    },
    stages: [
      { stage: "Planting & germination", months: "Jan – Mar", task: "Prepare deep furrows, add organic compost, and maintain moist soil.", categories: ["fertilizers", "machinery"] },
      { stage: "Tillering & grand growth", months: "Apr – Aug", task: "Schedule regular drip/sprinkler irrigation and monitor moisture levels.", categories: ["irrigation", "smart-farming", "fertilizers"] },
      { stage: "Maturation", months: "Sep – Nov", task: "Gradually reduce excess water near maturity and keep fields clean.", categories: ["tools", "farm-supplies"] },
      { stage: "Harvest", months: "Dec – Feb", task: "Cut cleanly at ground level and transport promptly.", categories: ["tools"] }
    ]
  },
  vegetables: {
    season: "Year-round staggered beds",
    regionNotes: {
      north: "Cool-season greens thrive Oct–Feb; cucurbits and warm veggies fit Mar–Jun.",
      west: "Staggered beds with mulch and drip kits help manage summer water use.",
      south: "Mild temperatures support rotating leafy, fruiting, and root crops all year.",
      east: "Plan raised beds during monsoon months to protect delicate roots.",
      general: "Rotate crop families each season and enrich soil with organic compost."
    },
    stages: [
      { stage: "Bed prep & compost", months: "Before sowing", task: "Work organic compost blend into raised beds and test soil pH.", categories: ["fertilizers", "soil-testing", "tools"] },
      { stage: "Seeding & nursery", months: "Weeks 1 – 3", task: "Start fine seeds in nursery trays or direct-sow into moist rows.", categories: ["seeds", "farm-supplies"] },
      { stage: "Watering & crop care", months: "Weeks 4 – 9", task: "Use drip or gentle nozzles, mulch soil, and apply neem-based care if needed.", categories: ["irrigation", "crop-protection", "farm-supplies"] },
      { stage: "Successive harvest", months: "Weeks 8+", task: "Harvest regularly with clean shears to encourage continued production.", categories: ["tools"] }
    ]
  }
};

window.AGRIMART_SAMPLE_PRODUCT_REVIEWS = {
  "heritage-tomato-seeds": [
    { name: "Kavita R.", location: "Pune, Maharashtra", rating: 5, date: "2026-11-12", title: "Even germination in nursery trays", body: "Started these in reusable trays and nearly every cell came up within a week. Clear packet labeling." },
    { name: "Suresh M.", location: "Belagavi, Karnataka", rating: 4, date: "2026-10-28", title: "Reliable garden variety", body: "Healthy seedlings so far with drip watering. Good value for the pack size." }
  ],
  "drip-irrigation-kit": [
    { name: "Deepak L.", location: "Nashik, Maharashtra", rating: 5, date: "2026-11-04", title: "Saved watering time immediately", body: "Straightforward setup across two vegetable beds. Water stays right near the roots." }
  ],
  "organic-compost-blend": [
    { name: "Ananya D.", location: "Mysuru, Karnataka", rating: 5, date: "2026-11-18", title: "Clean, rich texture", body: "Mixed cleanly into raised beds before transplanting tomatoes. Nice moisture retention." }
  ]
};

window.AGRIMART_SAMPLE_QA = {
  "heritage-tomato-seeds": [
    { question: "Can these be started in nursery trays before transplanting?", author: "Rohan S.", date: "2026-11-02", answer: "Demo sample note: Yes, starting tomato seeds in clean seedling trays makes watering and transplanting easier. Always check the packet instructions for depth and timing." }
  ],
  "drip-irrigation-kit": [
    { question: "Is this kit suitable for kitchen gardens or raised beds?", author: "Priya N.", date: "2026-10-21", answer: "Demo sample note: Starter kits are generally suited to small plots and raised beds. Verify line length and connector compatibility with your water source before ordering." }
  ]
};
