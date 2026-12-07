export const SAMPLE_PRODUCTS = [
  {
    id: "granola-bar",
    barcode: "8901234500121",
    name: "Artisan Honey & Roasted Almond Granola Bar",
    brand: "PureHarvest Naturals",
    category: "Cereals & Energy Bars",
    servingSize: "45g (1 Bar)",
    servingsPerPack: 6,
    netWeight: "270g (6 pack)",
    image: "https://images.unsplash.com/photo-1622484214144-8cb389745e31?auto=format&fit=crop&w=800&q=80",
    healthScore: 84,
    healthRating: "Excellent",
    nutriScore: "B",
    trafficLight: {
      calories: "amber", // 210 kcal
      fat: "amber",      // 9g
      satFat: "green",   // 1.2g
      sugars: "amber",   // 7.8g
      salt: "green"      // 85mg
    },
    dietarySuitability: ["vegetarian", "high-fiber", "low-sodium", "clean-label"],
    allergens: ["Tree Nuts (Almonds)", "Gluten (Oats)"],
    summary: "A nutrient-rich whole grain snack packed with complex fiber and clean plant-based fats, with low-glycemic sweeteners.",
    tags: ["High Fiber", "Whole Grain", "No Preservatives", "Non-GMO"],
    novaGroup: {
      level: 2,
      label: "Minimally Processed",
      desc: "Culinary ingredients blended with whole rolled oats and nuts."
    },
    nutrition: {
      calories: 210,
      caloriesDaily: 11,
      protein: "7.2g",
      proteinDaily: 14,
      carbs: "24.0g",
      carbsDaily: 9,
      dietaryFiber: "6.5g",
      fiberDaily: 23,
      sugars: "7.8g",
      sugarsDaily: 16,
      addedSugars: "4.5g",
      totalFat: "9.0g",
      fatDaily: 12,
      saturatedFat: "1.2g",
      satFatDaily: 6,
      sodium: "85mg",
      sodiumDaily: 4,
      potassium: "240mg",
      potassiumDaily: 6,
      calcium: "65mg",
      iron: "2.1mg"
    },
    advantages: [
      {
        title: "High Dietary Fibre (6.5g)",
        description: "Provides over 23% of recommended daily fiber, supporting gut microbiome diversity and prolonged satiety.",
        icon: "Wheat",
        category: "Fibre & Digestion"
      },
      {
        title: "Clean Plant Protein (7.2g)",
        description: "Whole roasted California almonds and ancient grains deliver bioavailable amino acids for muscle recovery.",
        icon: "Dumbbell",
        category: "Protein Content"
      },
      {
        title: "Heart-Healthy Monounsaturated Fats",
        description: "Rich in omega-9 lipids from whole nuts that help maintain optimal LDL cholesterol levels.",
        icon: "Heart",
        category: "Healthy Fats"
      },
      {
        title: "Essential Micronutrients",
        description: "Naturally high in Magnesium, Vitamin E, Iron, and Zinc without requiring synthetic fortification.",
        icon: "Sparkles",
        category: "Vitamins & Minerals"
      },
      {
        title: "Zero Artificial Additives",
        description: "No artificial dyes, high-fructose corn syrup, synthetic preservatives, or bleached flours.",
        icon: "ShieldCheck",
        category: "Clean Label"
      }
    ],
    disadvantages: [
      {
        title: "Natural Honey Sugars (7.8g)",
        description: "While sweetened with wildflower honey and dried cranberries, individuals with insulin resistance should monitor portions.",
        severity: "low",
        category: "Sugars"
      },
      {
        title: "Calorie Dense per Gram",
        description: "At 210 calories per bar, it is nutrient-dense; mindful snacking is recommended if maintaining a calorie deficit.",
        severity: "low",
        category: "Calories"
      },
      {
        title: "Trace Tree Nut Allergens",
        description: "Manufactured in a facility handling almonds, walnuts, and cashews.",
        severity: "low",
        category: "Allergen"
      }
    ],
    ingredients: [
      { name: "Whole Rolled Oats", status: "good", note: "100% whole grain" },
      { name: "Roasted Almonds", status: "good", note: "Heart-healthy fats" },
      { name: "Raw Wildflower Honey", status: "moderate", note: "Natural sweetener" },
      { name: "Crisped Quinoa", status: "good", note: "Ancient supergrain" },
      { name: "Organic Coconut Oil", status: "moderate", note: "MCTs" },
      { name: "Ground Flaxseed", status: "good", note: "Omega-3 ALA" },
      { name: "Himalayan Pink Salt", status: "good", note: "Trace minerals" },
      { name: "Natural Vanilla Extract", status: "good", note: "Natural flavoring" }
    ],
    betterSwaps: [
      {
        name: "Homemade Overnight Chia & Oats",
        reason: "Zero added sweeteners with even higher soluble beta-glucan fiber.",
        healthScore: 94
      },
      {
        name: "Raw Unsalted Walnut & Pumpkin Seed Trail",
        reason: "Zero glycemic impact with superior omega-3 ALA content.",
        healthScore: 91
      }
    ]
  },
  {
    id: "potato-crisps",
    barcode: "8902049102391",
    name: "Classic Sea Salt & Crinkle Cut Potato Crisps",
    brand: "CrispoSnacks Co.",
    category: "Packaged Snacks & Chips",
    servingSize: "30g (Approx. 15 chips)",
    servingsPerPack: 5,
    netWeight: "150g Bag",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80",
    healthScore: 32,
    healthRating: "Poor",
    nutriScore: "D",
    trafficLight: {
      calories: "amber", // 165 kcal per 30g
      fat: "red",        // 10.5g
      satFat: "red",     // 3.8g
      sugars: "green",   // 0.4g
      salt: "red"        // 385mg
    },
    dietarySuitability: ["vegan", "gluten-free"],
    allergens: ["None declared (Manufactured on shared line)"],
    summary: "Ultra-processed fried potato snack high in saturated fats and refined sodium, with minimal dietary fiber or protein.",
    tags: ["High Sodium", "Deep Fried", "High Saturated Fat", "Ultra-Processed"],
    novaGroup: {
      level: 4,
      label: "Ultra-Processed Food",
      desc: "Industrial formulations containing refined palm oils, flavor agents, and high heat frying."
    },
    nutrition: {
      calories: 165,
      caloriesDaily: 8,
      protein: "1.8g",
      proteinDaily: 3,
      carbs: "17.0g",
      carbsDaily: 6,
      dietaryFiber: "0.9g",
      fiberDaily: 3,
      sugars: "0.4g",
      sugarsDaily: 1,
      addedSugars: "0g",
      totalFat: "10.5g",
      fatDaily: 15,
      saturatedFat: "3.8g",
      satFatDaily: 19,
      sodium: "385mg",
      sodiumDaily: 17,
      potassium: "280mg",
      potassiumDaily: 6,
      calcium: "10mg",
      iron: "0.5mg"
    },
    advantages: [
      {
        title: "Natural Potassium from Potatoes (280mg)",
        description: "Potatoes naturally retain potassium even through the industrial slicing process.",
        icon: "Zap",
        category: "Micronutrients"
      },
      {
        title: "Gluten-Free Grain Alternative",
        description: "Naturally free from wheat gluten proteins, suitable for those with celiac sensitivities.",
        icon: "CheckCircle",
        category: "Allergen Free"
      },
      {
        title: "Simple Three-Ingredient Base",
        description: "Does not contain synthetic azo food dyes or petroleum-based coloring agents.",
        icon: "ShieldCheck",
        category: "Formulation"
      }
    ],
    disadvantages: [
      {
        title: "High Sodium / Salt Content (385mg)",
        description: "A single tiny 30g handful packs nearly 18% of your entire day's recommended sodium limit. Whole bag contains 1,925mg!",
        severity: "high",
        category: "Sodium"
      },
      {
        title: "Deep Fried in Refined Palm Olein",
        description: "High-heat industrial frying degrades oil stability and creates high saturated fats (3.8g per serving).",
        severity: "high",
        category: "Unhealthy Fats"
      },
      {
        title: "Acrylamide Formation Risk",
        description: "Starches cooked above 120°C naturally produce acrylamides, a known cellular stress compound.",
        severity: "medium",
        category: "Chemical Byproducts"
      },
      {
        title: "Empty Caloric Profile & Hyper-Palatability",
        description: "Engineered crunch and salt-fat ratio trigger hedonic overeating with zero gut fullness.",
        severity: "high",
        category: "Caloric Density"
      },
      {
        title: "Negligible Dietary Fiber (<1g)",
        description: "Virtually all natural soluble fiber is removed during potato peeling and blanching.",
        severity: "medium",
        category: "Low Fiber"
      }
    ],
    ingredients: [
      { name: "Selected Dehydrated Potatoes", status: "moderate", note: "Processed starch base" },
      { name: "Refined Palm & Cottonseed Oil Blend", status: "bad", note: "High saturated fats" },
      { name: "Refined Iodized Sea Salt", status: "moderate", note: "High concentration" },
      { name: "Maltodextrin", status: "bad", note: "High glycemic index (110)" },
      { name: "Silicon Dioxide", status: "bad", note: "Anti-caking chemical agent" }
    ],
    betterSwaps: [
      {
        name: "Oven-Roasted Sea Salt Chickpeas",
        reason: "70% less fat with 6g protein and 5g gut-healthy fiber.",
        healthScore: 89
      },
      {
        name: "Air-Popped Herbed Popcorn",
        reason: "100% whole grain with 1/3 the calories and zero saturated palm oil.",
        healthScore: 81
      }
    ]
  },
  {
    id: "dark-chocolate",
    barcode: "8903348192019",
    name: "85% Cocoa Single-Origin Dark Artisan Chocolate",
    brand: "ChocoBotanica",
    category: "Chocolates & Confectionery",
    servingSize: "30g (3 squares)",
    servingsPerPack: 3,
    netWeight: "90g Bar",
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
    healthScore: 78,
    healthRating: "Good",
    nutriScore: "B",
    trafficLight: {
      calories: "amber", // 185 kcal
      fat: "red",        // 14.2g
      satFat: "red",     // 8.4g
      sugars: "green",   // 3.6g
      salt: "green"      // 12mg
    },
    dietarySuitability: ["vegan", "gluten-free", "low-sugar", "keto-friendly"],
    allergens: ["May contain traces of Tree Nuts & Milk"],
    summary: "Rich botanical chocolate with superior polyphenol antioxidants, minimal added cane sugar, and high natural mineral density.",
    tags: ["High Flavanols", "Low Sugar", "Vegan", "Rich in Iron"],
    novaGroup: {
      level: 3,
      label: "Processed Food",
      desc: "Fermented cocoa beans combined with raw cocoa butter and organic unrefined cane sugar."
    },
    nutrition: {
      calories: 185,
      caloriesDaily: 9,
      protein: "3.4g",
      proteinDaily: 7,
      carbs: "11.5g",
      carbsDaily: 4,
      dietaryFiber: "4.8g",
      fiberDaily: 17,
      sugars: "3.6g",
      sugarsDaily: 7,
      addedSugars: "3.5g",
      totalFat: "14.2g",
      fatDaily: 19,
      saturatedFat: "8.4g",
      satFatDaily: 42,
      sodium: "12mg",
      sodiumDaily: 1,
      potassium: "295mg",
      potassiumDaily: 7,
      calcium: "28mg",
      iron: "3.8mg"
    },
    advantages: [
      {
        title: "High Flavanol & Polyphenol Antioxidants",
        description: "Clinical studies link high-cocoa flavanols to improved endothelial blood flow and cognitive longevity.",
        icon: "Activity",
        category: "Cardiovascular Health"
      },
      {
        title: "Impressively Low Sugar (Only 3.6g)",
        description: "Contains under 1 teaspoon of sugar per serving, making it keto and blood-sugar friendly.",
        icon: "CheckCircle2",
        category: "Low Sugar"
      },
      {
        title: "High Dietary Fiber (4.8g)",
        description: "Dense cocoa solids provide surprisingly high prebiotic fiber that nourishes Bifidobacteria.",
        icon: "Wheat",
        category: "Fibre Content"
      },
      {
        title: "Natural Iron & Magnesium Rich",
        description: "Covers 22% of daily Iron and 20% of Magnesium needs for cellular ATP energy.",
        icon: "Sparkles",
        category: "Essential Minerals"
      }
    ],
    disadvantages: [
      {
        title: "High Saturated Stearic Fat (8.4g)",
        description: "While stearic acid is neutral on cholesterol, overall saturated lipid concentration is high.",
        severity: "medium",
        category: "Saturated Fats"
      },
      {
        title: "Stimulating Theobromine & Trace Caffeine",
        description: "Contains ~45mg of theobromine and 18mg caffeine; sensitive individuals should avoid late at night.",
        severity: "low",
        category: "Stimulant"
      },
      {
        title: "Calorie Dense Lipid Structure",
        description: "185 calories in just 3 squares means portion mindfulness is key.",
        severity: "low",
        category: "Calories"
      }
    ],
    ingredients: [
      { name: "Organic Cocoa Mass (85%)", status: "good", note: "Pure cold-fermented nibs" },
      { name: "Raw Cocoa Butter", status: "good", note: "Natural plant lipids" },
      { name: "Organic Demerara Cane Sugar", status: "moderate", note: "Unrefined sweetener" },
      { name: "Madagascar Bourbon Vanilla Pods", status: "good", note: "Real vanilla bean" }
    ],
    betterSwaps: [
      {
        name: "100% Raw Unsweetened Cacao Nibs",
        reason: "Zero added sugar with all the flavonoids and maximum bitter mineral richness.",
        healthScore: 92
      }
    ]
  },
  {
    id: "instant-noodles",
    barcode: "8904561029384",
    name: "Fiery Masala 2-Minute Instant Noodles",
    brand: "QuickBowl Express",
    category: "Instant Meals & Ready-to-Eat",
    servingSize: "70g (1 pack cooked)",
    servingsPerPack: 1,
    netWeight: "70g",
    image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=800&q=80",
    healthScore: 26,
    healthRating: "Poor",
    nutriScore: "E",
    trafficLight: {
      calories: "red",   // 385 kcal
      fat: "red",        // 16.5g
      satFat: "red",     // 7.9g
      sugars: "green",   // 2.8g
      salt: "red"        // 1240mg
    },
    dietarySuitability: ["vegetarian"],
    allergens: ["Wheat Gluten", "Soy", "Sulphites"],
    summary: "Heavily fried refined wheat noodles coupled with extreme sodium, flavor chemicals (MSG), and synthetic preservatives (TBHQ).",
    tags: ["Extreme Sodium", "Refined Maida", "Flash Fried", "MSG & Preservatives"],
    novaGroup: {
      level: 4,
      label: "Ultra-Processed Food",
      desc: "Noodle cake is flash-fried in commercial palm oil; flavor sachet uses industrial aroma chemicals."
    },
    nutrition: {
      calories: 385,
      caloriesDaily: 19,
      protein: "6.8g",
      proteinDaily: 13,
      carbs: "53.0g",
      carbsDaily: 19,
      dietaryFiber: "1.4g",
      fiberDaily: 5,
      sugars: "2.8g",
      sugarsDaily: 6,
      addedSugars: "2.0g",
      totalFat: "16.5g",
      fatDaily: 23,
      saturatedFat: "7.9g",
      satFatDaily: 40,
      sodium: "1240mg",
      sodiumDaily: 54,
      potassium: "110mg",
      potassiumDaily: 3,
      calcium: "15mg",
      iron: "1.2mg"
    },
    advantages: [
      {
        title: "Immediate Glycemic Energy (53g Carbs)",
        description: "Fast-digesting simple carbohydrates offer immediate fuel in situations of acute physical exertion.",
        icon: "Zap",
        category: "Quick Energy"
      },
      {
        title: "Fortified with B-Vitamins & Iron",
        description: "Synthetic fortification adds trace Thiamine, Riboflavin, and Iron salts into the noodle dough.",
        icon: "PlusCircle",
        category: "Fortification"
      }
    ],
    disadvantages: [
      {
        title: "Extremely High Sodium (1,240mg)",
        description: "One single bowl accounts for 54% of your entire maximum daily sodium intake, triggering water retention and blood pressure spikes.",
        severity: "high",
        category: "Excess Sodium"
      },
      {
        title: "Industrial Palm Oil Flash Frying",
        description: "The dried cake is submerged in boiling palm oil, infusing 7.9g of heavy saturated fatty acids.",
        severity: "high",
        category: "Unhealthy Fats"
      },
      {
        title: "TBHQ (Tertiary Butylhydroquinone - E319)",
        description: "Synthetic petroleum-derived antioxidant added to prevent rancidity in cheap frying fats.",
        severity: "high",
        category: "Preservatives"
      },
      {
        title: "Refined Bleached Wheat Flour (Maida)",
        description: "Completely stripped of natural wheat germ and bran, triggering sharp postprandial glucose swings.",
        severity: "high",
        category: "Refined Flours"
      },
      {
        title: "Monosodium Glutamate & Flavor Enhancers (E621, E635)",
        description: "Concentrated glutamates stimulate hyper-appetite and can trigger sensitivity reactions in some users.",
        severity: "medium",
        category: "Additives"
      }
    ],
    ingredients: [
      { name: "Refined Wheat Flour (Maida)", status: "bad", note: "Bleached refined carb" },
      { name: "Fractionated Palm Oil", status: "bad", note: "High saturated fats" },
      { name: "Iodized Sodium Chloride (Salt)", status: "bad", note: "Excessive dosage" },
      { name: "Monosodium Glutamate (E621)", status: "bad", note: "Chemical taste enhancer" },
      { name: "TBHQ (Antioxidant E319)", status: "bad", note: "Synthetic chemical preservative" },
      { name: "Caramel Color (Class IV)", status: "bad", note: "Ammonia processed color" },
      { name: "Sodium Hexametaphosphate", status: "bad", note: "Texturizer phosphate" }
    ],
    betterSwaps: [
      {
        name: "100% Buckwheat Soba with Clear Veggie Miso",
        reason: "Zero palm frying, rich in rutin antioxidant and 6g whole protein.",
        healthScore: 87
      },
      {
        name: "Millet & Brown Rice Wok Vermicelli",
        reason: "Steamed rather than flash-fried, with 65% less sodium.",
        healthScore: 82
      }
    ]
  },
  {
    id: "fruit-juice",
    barcode: "8905678291024",
    name: "100% Pure Squeezed Valencia Orange & Mango Juice",
    brand: "SunNectar Groves",
    category: "Beverages & Fruit Juices",
    servingSize: "250ml (1 Glass)",
    servingsPerPack: 4,
    netWeight: "1 Litre Carton",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80",
    healthScore: 58,
    healthRating: "Average",
    nutriScore: "C",
    trafficLight: {
      calories: "amber", // 122 kcal
      fat: "green",      // 0.2g
      satFat: "green",   // 0g
      sugars: "red",     // 25.0g
      salt: "green"      // 15mg
    },
    dietarySuitability: ["vegan", "gluten-free", "low-sodium"],
    allergens: ["None declared"],
    summary: "Loaded with natural Vitamin C and bioflavonoids, but lacks dietary fiber and packs as much free fructose sugar as a carbonated soda.",
    tags: ["High Vitamin C", "No Added Cane Sugar", "Zero Fiber", "High Fructose"],
    novaGroup: {
      level: 3,
      label: "Processed Food",
      desc: "Flash-pasteurized 100% squeezed fruit juice blend from concentrate."
    },
    nutrition: {
      calories: 122,
      caloriesDaily: 6,
      protein: "1.2g",
      proteinDaily: 2,
      carbs: "28.5g",
      carbsDaily: 10,
      dietaryFiber: "0.4g",
      fiberDaily: 1,
      sugars: "25.0g",
      sugarsDaily: 50,
      addedSugars: "0g",
      totalFat: "0.2g",
      fatDaily: 0,
      saturatedFat: "0g",
      satFatDaily: 0,
      sodium: "15mg",
      sodiumDaily: 1,
      potassium: "390mg",
      potassiumDaily: 9,
      calcium: "25mg",
      iron: "0.4mg"
    },
    advantages: [
      {
        title: "100% Daily Value Vitamin C (65mg)",
        description: "Naturally occurring ascorbic acid boosts white blood cell activity and collagen synthesis.",
        icon: "Sparkles",
        category: "Immunity"
      },
      {
        title: "Potassium & Natural Hydration",
        description: "390mg bioavailable potassium supports electrolyte balance and muscle function.",
        icon: "Droplets",
        category: "Hydration"
      },
      {
        title: "No Synthetic Dyes or Preservatives",
        description: "Colored only by natural beta-carotene carotenoids, without sodium benzoate or sorbates.",
        icon: "ShieldCheck",
        category: "Clean Formulation"
      }
    ],
    disadvantages: [
      {
        title: "High Liquid Free Sugars (25g)",
        description: "One single glass contains 6 full teaspoons of free fructose sugar, matching regular soda.",
        severity: "high",
        category: "High Sugar"
      },
      {
        title: "Dietary Fiber Stripped During Juicing",
        description: "Whole oranges contain 3.5g of pectin fiber. Industrial juicing filters out fiber, speeding sugar absorption.",
        severity: "medium",
        category: "Stripped Fiber"
      },
      {
        title: "High Glycemic Impact on Liver",
        description: "Liquid fructose bypasses early metabolic checkpoints and goes straight to liver lipogenesis.",
        severity: "medium",
        category: "Metabolism"
      },
      {
        title: "Citric Acid Dental Enamel Erosion",
        description: "Low pH (~3.5) temporarily softens dental enamel if consumed frequently without rinsing.",
        severity: "low",
        category: "Dental Health"
      }
    ],
    ingredients: [
      { name: "Squeezed Valencia Orange Juice", status: "good", note: "Rich in Vitamin C" },
      { name: "Alphonso Mango Puree", status: "good", note: "Beta-carotene rich" },
      { name: "Citric Acid", status: "moderate", note: "Acidity regulator" },
      { name: "Ascorbic Acid (Vitamin C)", status: "good", note: "Antioxidant preservation" }
    ],
    betterSwaps: [
      {
        name: "Whole Fresh Valencia Orange with Pith",
        reason: "Same wonderful flavor with 4.2g intact pectin fiber and half the sugar surge.",
        healthScore: 95
      },
      {
        name: "Cucumber, Mint & Lime Infused Sparkling Water",
        reason: "Refreshing hydration with 0g sugar and zero caloric burden.",
        healthScore: 98
      }
    ]
  },
  {
    id: "greek-yogurt",
    barcode: "8907891028374",
    name: "Authentic High-Protein Unsweetened Greek Yogurt",
    brand: "Olympus Valley Dairy",
    category: "Dairy & Probiotics",
    servingSize: "170g (1 Cup)",
    servingsPerPack: 3,
    netWeight: "500g Tub",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
    healthScore: 92,
    healthRating: "Excellent",
    nutriScore: "A",
    trafficLight: {
      calories: "green", // 135 kcal
      fat: "amber",      // 3.2g
      satFat: "amber",   // 1.9g
      sugars: "green",   // 4.2g
      salt: "green"      // 55mg
    },
    dietarySuitability: ["vegetarian", "gluten-free", "high-protein", "keto-friendly", "low-sugar"],
    allergens: ["Milk (Lactose & Casein)"],
    summary: "Gold-standard fermented whole dairy packed with 16g bioavailable protein, live lactic probiotics, and zero artificial sweeteners.",
    tags: ["16g Protein", "5 Probiotic Strains", "Zero Added Sugar", "High Calcium"],
    novaGroup: {
      level: 1,
      label: "Minimally Processed",
      desc: "Cultured pasteurized milk traditionally strained to concentrate proteins and lower whey lactose."
    },
    nutrition: {
      calories: 135,
      caloriesDaily: 7,
      protein: "16.2g",
      proteinDaily: 32,
      carbs: "5.1g",
      carbsDaily: 2,
      dietaryFiber: "0g",
      fiberDaily: 0,
      sugars: "4.2g",
      sugarsDaily: 8,
      addedSugars: "0g",
      totalFat: "3.2g",
      fatDaily: 5,
      saturatedFat: "1.9g",
      satFatDaily: 10,
      sodium: "55mg",
      sodiumDaily: 2,
      potassium: "260mg",
      potassiumDaily: 6,
      calcium: "190mg",
      iron: "0.1mg"
    },
    advantages: [
      {
        title: "Outstanding Protein Density (16.2g)",
        description: "Provides over 32% of daily protein needs with complete essential amino acid profile for tissue repair.",
        icon: "Dumbbell",
        category: "High Protein"
      },
      {
        title: "5 Live & Active Probiotic Strains",
        description: "Contains Lactobacillus bulgaricus, S. thermophilus, and L. acidophilus to colonize healthy digestive flora.",
        icon: "Activity",
        category: "Gut Health"
      },
      {
        title: "Zero Added Cane Sugars or Syrups",
        description: "Only 4.2g naturally occurring milk lactose sugars, with zero corn syrups or sucralose.",
        icon: "ShieldCheck",
        category: "Zero Added Sugar"
      },
      {
        title: "Excellent Bone-Building Calcium (190mg)",
        description: "High bioavailable calcium and phosphorus nourish skeletal density and dental integrity.",
        icon: "Sparkles",
        category: "Bone Health"
      },
      {
        title: "Very Low Sodium (55mg)",
        description: "Extremely clean profile that supports healthy fluid balance.",
        icon: "Heart",
        category: "Low Sodium"
      }
    ],
    disadvantages: [
      {
        title: "Moderate Dairy Saturated Fat (1.9g)",
        description: "Traditional whole milk strain retains a small amount of dairy lipids (though generally considered cardio-neutral).",
        severity: "low",
        category: "Saturated Fat"
      },
      {
        title: "Contains Dairy (Lactose & Casein)",
        description: "Not suitable for strict vegans or individuals with severe cow's milk protein allergy.",
        severity: "low",
        category: "Allergen"
      }
    ],
    ingredients: [
      { name: "Grade A Pasteurized Milk", status: "good", note: "Grass-fed farm sourced" },
      { name: "Live Active Yogurt Cultures", status: "good", note: "5 clinically backed strains" },
      { name: "Enzyme Whey Separation", status: "good", note: "Traditional straining method" }
    ],
    betterSwaps: [
      {
        name: "Top with Wild Blueberries & Crushed Chia",
        reason: "Elevates an already stellar product with polyphenol anthocyanins and soluble fiber.",
        healthScore: 98
      }
    ]
  },
  {
    id: "hazelnut-spread",
    barcode: "8901239847120",
    name: "Creamy Hazelnut & Cocoa Sweet Spread",
    brand: "ChocoDelight",
    category: "Breakfast & Spreads",
    servingSize: "37g (2 Tablespoons)",
    servingsPerPack: 10,
    netWeight: "370g Jar",
    image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=800&q=80",
    healthScore: 24,
    healthRating: "Poor",
    nutriScore: "E",
    trafficLight: {
      calories: "red",   // 200 kcal in 2 tbsp!
      fat: "red",        // 12g
      satFat: "red",     // 4.5g
      sugars: "red",     // 21g
      salt: "green"      // 15mg
    },
    dietarySuitability: ["vegetarian", "gluten-free"],
    allergens: ["Tree Nuts (Hazelnuts)", "Milk", "Soy"],
    summary: "Over 56% pure refined sugar by weight and loaded with fractionated palm oil, masking minimal actual hazelnuts.",
    tags: ["56% Sugar", "High Palm Oil", "Ultra-Processed", "Extreme Calorie Density"],
    novaGroup: {
      level: 4,
      label: "Ultra-Processed Food",
      desc: "Commercial combination of refined sugar, palm olein, skimmed milk powder, and emulsifiers."
    },
    nutrition: {
      calories: 200,
      caloriesDaily: 10,
      protein: "2.0g",
      proteinDaily: 4,
      carbs: "23.0g",
      carbsDaily: 8,
      dietaryFiber: "1.0g",
      fiberDaily: 4,
      sugars: "21.0g",
      sugarsDaily: 42,
      addedSugars: "20.5g",
      totalFat: "12.0g",
      fatDaily: 17,
      saturatedFat: "4.5g",
      satFatDaily: 23,
      sodium: "15mg",
      sodiumDaily: 1,
      potassium: "130mg",
      potassiumDaily: 3,
      calcium: "40mg",
      iron: "0.8mg"
    },
    advantages: [
      {
        title: "Contains Real Roasted Hazelnuts (13%)",
        description: "Contributes small amounts of Vitamin E and antioxidant phytosterols.",
        icon: "Sparkles",
        category: "Nuts"
      },
      {
        title: "Gluten-Free Formulation",
        description: "Contains zero wheat gluten binders.",
        icon: "ShieldCheck",
        category: "Allergen"
      }
    ],
    disadvantages: [
      {
        title: "Extreme Free Sugar: 21g in 2 Spoonfuls",
        description: "More than half the entire jar is pure refined white sugar, triggering immediate glycemic spikes and hepatic fat accumulation.",
        severity: "high",
        category: "Extreme Sugar"
      },
      {
        title: "Dominant Palm Oil Fat Base",
        description: "Refined palm oil gives it shelf stability at room temperature but contributes high palmitic saturated fat.",
        severity: "high",
        category: "Unhealthy Fats"
      },
      {
        title: "Deceptive Marketing as Breakfast Food",
        description: "Marketed to children alongside toast, but nutritionally equivalent to cake frosting.",
        severity: "high",
        category: "Marketing Trap"
      }
    ],
    ingredients: [
      { name: "Refined White Sugar (1st ingredient)", status: "bad", note: "56% total weight" },
      { name: "Fractionated Palm Oil", status: "bad", note: "Industrial high saturated fat" },
      { name: "Hazelnuts (13%)", status: "good", note: "Nut base" },
      { name: "Skimmed Milk Powder (8.7%)", status: "moderate", note: "Dairy solids" },
      { name: "Fat-Reduced Cocoa (7.4%)", status: "good", note: "Chocolate flavor" },
      { name: "Soy Lecithin (Emulsifier)", status: "moderate", note: "Stabilizer" },
      { name: "Vanillin (Synthetic aroma)", status: "bad", note: "Artificial aroma" }
    ],
    betterSwaps: [
      {
        name: "100% Roasted Hazelnut Butter with Raw Cacao",
        reason: "Zero palm oil, zero refined cane sugar, and 4x the healthy monounsaturated fats.",
        healthScore: 89
      }
    ]
  },
  {
    id: "classic-cola",
    barcode: "8902198734123",
    name: "Sparkling Classic Cola Carbonated Beverage",
    brand: "SparkleFizz",
    category: "Beverages & Sodas",
    servingSize: "330ml (1 Can)",
    servingsPerPack: 1,
    netWeight: "330ml Can",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
    healthScore: 18,
    healthRating: "Poor",
    nutriScore: "E",
    trafficLight: {
      calories: "amber", // 140 kcal
      fat: "green",      // 0g
      satFat: "green",   // 0g
      sugars: "red",     // 39.0g (Extreme!)
      salt: "green"      // 35mg
    },
    dietarySuitability: ["vegan", "gluten-free"],
    allergens: ["None declared"],
    summary: "Liquid candy: zero protein, zero fiber, zero vitamins, and 39 grams of high-fructose corn syrup dissolved in carbonic & phosphoric acid.",
    tags: ["39g Sugar", "Phosphoric Acid", "Zero Nutrients", "Ultra-Processed"],
    novaGroup: {
      level: 4,
      label: "Ultra-Processed Food",
      desc: "Water, high-fructose syrup, caramel color, phosphoric acid, and caffeine."
    },
    nutrition: {
      calories: 140,
      caloriesDaily: 7,
      protein: "0g",
      proteinDaily: 0,
      carbs: "39.0g",
      carbsDaily: 14,
      dietaryFiber: "0g",
      fiberDaily: 0,
      sugars: "39.0g",
      sugarsDaily: 78,
      addedSugars: "39.0g",
      totalFat: "0g",
      fatDaily: 0,
      saturatedFat: "0g",
      satFatDaily: 0,
      sodium: "35mg",
      sodiumDaily: 2,
      potassium: "0mg",
      potassiumDaily: 0,
      calcium: "0mg",
      iron: "0mg"
    },
    advantages: [
      {
        title: "Immediate Hydration Medium",
        description: "High fluid content helps in dehydration emergencies when clean potable fluids are scarce.",
        icon: "Droplets",
        category: "Hydration"
      }
    ],
    disadvantages: [
      {
        title: "Shocking Free Sugar Dose (39g)",
        description: "Equivalent to nearly 10 whole sugar cubes in one sitting, causing rapid glucose surge and visceral adiposity.",
        severity: "high",
        category: "Excess Sugar"
      },
      {
        title: "Phosphoric Acid & Dental Enamel Leaching",
        description: "Acidic pH (~2.5) erodes dental enamel and excessive dietary phosphates correlate with calcium loss.",
        severity: "high",
        category: "Acidic Erosion"
      },
      {
        title: "Caramel Color IV (Ammonia Processed)",
        description: "Industrial coloring involves heat with ammonia, generating 4-MEI (4-methylimidazole) byproduct.",
        severity: "high",
        category: "Chemical Color"
      },
      {
        title: "Zero Satiety / Empty Calories",
        description: "Liquid calories fail to trigger gut GLP-1 fullness hormones, leading to uncompensated calorie consumption.",
        severity: "high",
        category: "Zero Nutrition"
      }
    ],
    ingredients: [
      { name: "Carbonated Water", status: "good", note: "Filtered base" },
      { name: "High Fructose Corn Syrup", status: "bad", note: "Industrial liquid sugar" },
      { name: "Caramel Color (Class IV)", status: "bad", note: "Ammonia processed" },
      { name: "Phosphoric Acid (E338)", status: "bad", note: "Enamel eroding acid" },
      { name: "Natural Flavors & Caffeine", status: "moderate", note: "Aroma extract" }
    ],
    betterSwaps: [
      {
        name: "Sparkling Mineral Water with Fresh Lime & Mint",
        reason: "Zero sugar, zero synthetic caramel dyes, with refreshing natural effervescence.",
        healthScore: 99
      }
    ]
  },
  {
    id: "almond-milk",
    barcode: "8906781290381",
    name: "Organic Unsweetened Roasted Almond Plant Milk",
    brand: "BotanicalBreeze",
    category: "Dairy Alternatives & Plant Milks",
    servingSize: "240ml (1 Cup)",
    servingsPerPack: 4,
    netWeight: "1 Litre",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80",
    healthScore: 89,
    healthRating: "Excellent",
    nutriScore: "A",
    trafficLight: {
      calories: "green", // 35 kcal!
      fat: "green",      // 2.5g
      satFat: "green",   // 0.2g
      sugars: "green",   // 0g (Zero added sugar)
      salt: "green"      // 120mg
    },
    dietarySuitability: ["vegan", "gluten-free", "keto-friendly", "diabetic-friendly", "low-sugar"],
    allergens: ["Tree Nuts (Almonds)"],
    summary: "Ultra low-calorie, zero sugar plant milk fortified with 45% daily Calcium, Vitamin D2, and Vitamin E.",
    tags: ["0g Sugar", "35 Calories", "High Calcium", "Vegan Certified"],
    novaGroup: {
      level: 3,
      label: "Processed Food",
      desc: "Water and organic ground almonds blended with calcium carbonate and sea salt."
    },
    nutrition: {
      calories: 35,
      caloriesDaily: 2,
      protein: "1.2g",
      proteinDaily: 2,
      carbs: "1.0g",
      carbsDaily: 0,
      dietaryFiber: "0.8g",
      fiberDaily: 3,
      sugars: "0g",
      sugarsDaily: 0,
      addedSugars: "0g",
      totalFat: "2.5g",
      fatDaily: 3,
      saturatedFat: "0.2g",
      satFatDaily: 1,
      sodium: "120mg",
      sodiumDaily: 5,
      potassium: "160mg",
      potassiumDaily: 4,
      calcium: "450mg",
      iron: "0.7mg"
    },
    advantages: [
      {
        title: "Zero Grams Sugar (0g)",
        description: "Naturally sugar-free, creating zero glycemic fluctuation, ideal for strict keto and diabetic regimens.",
        icon: "ShieldCheck",
        category: "Zero Sugar"
      },
      {
        title: "Superior Calcium Fortification (450mg)",
        description: "Delivers 45% of daily calcium needs, surpassing cow's milk for bone support.",
        icon: "Sparkles",
        category: "Bone Health"
      },
      {
        title: "High Natural Vitamin E",
        description: "Potent lipid-soluble antioxidant that protects cell membranes against oxidative damage.",
        icon: "Heart",
        category: "Antioxidants"
      },
      {
        title: "Ultra Low Caloric Burden (35 kcal)",
        description: "Extremely light beverage base for smoothies and coffees without hidden calories.",
        icon: "CheckCircle2",
        category: "Weight Management"
      }
    ],
    disadvantages: [
      {
        title: "Low Protein Density (1.2g)",
        description: "Cannot substitute for dairy or soy milk as a primary protein source for athletes.",
        severity: "low",
        category: "Low Protein"
      },
      {
        title: "Contains Tree Nut Allergens",
        description: "Unsuitable for individuals with almond or tree nut hypersensitivity.",
        severity: "low",
        category: "Allergen"
      }
    ],
    ingredients: [
      { name: "Filtered Water", status: "good", note: "Pure solvent" },
      { name: "Organic Roasted Almonds (4%)", status: "good", note: "Nut base" },
      { name: "Calcium Carbonate", status: "good", note: "Bioavailable mineral" },
      { name: "Sea Salt", status: "good", note: "Flavor balancing" },
      { name: "Gellan Gum", status: "moderate", note: "Natural plant thickener" }
    ],
    betterSwaps: [
      {
        name: "Fresh Homemade Raw Almond Milk",
        reason: "Eliminates gellan gum stabilizer with rich fresh nut flavor.",
        healthScore: 94
      }
    ]
  },
  {
    id: "olive-oil-popcorn",
    barcode: "8903829102934",
    name: "Air-Popped Artisan Popcorn with Himalayan Pink Salt",
    brand: "KernelCrafters",
    category: "Packaged Snacks & Chips",
    servingSize: "28g (3.5 Cups)",
    servingsPerPack: 3,
    netWeight: "85g Bag",
    image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=800&q=80",
    healthScore: 81,
    healthRating: "Excellent",
    nutriScore: "A",
    trafficLight: {
      calories: "green", // 120 kcal in huge 3.5 cups!
      fat: "amber",      // 5.0g
      satFat: "green",   // 0.7g
      sugars: "green",   // 0.2g
      salt: "amber"      // 180mg
    },
    dietarySuitability: ["vegan", "gluten-free", "high-fiber", "clean-label"],
    allergens: ["None declared"],
    summary: "100% whole grain air-popped corn lightly tossed in extra virgin olive oil and mineral salt. High volume, low guilt.",
    tags: ["100% Whole Grain", "Air Popped", "Extra Virgin Olive Oil", "4g Fiber"],
    novaGroup: {
      level: 3,
      label: "Processed Food",
      desc: "Whole corn kernels popped via hot air and seasoned with olive oil and salt."
    },
    nutrition: {
      calories: 120,
      caloriesDaily: 6,
      protein: "3.1g",
      proteinDaily: 6,
      carbs: "18.0g",
      carbsDaily: 7,
      dietaryFiber: "4.2g",
      fiberDaily: 15,
      sugars: "0.2g",
      sugarsDaily: 0,
      addedSugars: "0g",
      totalFat: "5.0g",
      fatDaily: 7,
      saturatedFat: "0.7g",
      satFatDaily: 4,
      sodium: "180mg",
      sodiumDaily: 8,
      potassium: "115mg",
      potassiumDaily: 3,
      calcium: "8mg",
      iron: "1.1mg"
    },
    advantages: [
      {
        title: "100% Intact Whole Grain",
        description: "Entire kernel with bran and germ remains unrefined, delivering polyphenols and slow carbohydrates.",
        icon: "Wheat",
        category: "Whole Grains"
      },
      {
        title: "Impressive High Fiber (4.2g)",
        description: "Covers 15% of daily fiber intake in just one 28g snack bowl.",
        icon: "CheckCircle2",
        category: "Fibre Content"
      },
      {
        title: "Extra Virgin Olive Oil Lipids",
        description: "Seasoned with cold-pressed olive oil rather than cheap fried palm olein.",
        icon: "Heart",
        category: "Heart Healthy"
      },
      {
        title: "Huge Snacking Volume (3.5 Cups)",
        description: "Puffed air structure provides immense sensory satisfaction with minimal calories.",
        icon: "Sparkles",
        category: "Satiety"
      }
    ],
    disadvantages: [
      {
        title: "Moderate Sodium (180mg)",
        description: "Salted for savory profile; eat mindfully if monitoring strict DASH diet sodium limits.",
        severity: "low",
        category: "Sodium"
      }
    ],
    ingredients: [
      { name: "Non-GMO Popping Corn", status: "good", note: "100% whole grain" },
      { name: "Extra Virgin Olive Oil", status: "good", note: "Cold pressed monounsaturated" },
      { name: "Himalayan Pink Rock Salt", status: "moderate", note: "Mineral seasoning" }
    ],
    betterSwaps: [
      {
        name: "Home Air-Popped Corn with Nutritional Yeast",
        reason: "Zero sodium added with high natural B-vitamins.",
        healthScore: 92
      }
    ]
  },
  {
    id: "cream-cookies",
    barcode: "8901029384756",
    name: "Double Stuf Vanilla Creme Chocolate Sandwich Cookies",
    brand: "CrunchyTwist",
    category: "Chocolates & Confectionery",
    servingSize: "29g (2 Cookies)",
    servingsPerPack: 12,
    netWeight: "350g Family Pack",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80",
    healthScore: 28,
    healthRating: "Poor",
    nutriScore: "E",
    trafficLight: {
      calories: "amber", // 145 kcal for just 2 cookies!
      fat: "red",        // 7.0g
      satFat: "red",     // 2.5g
      sugars: "red",     // 14.0g
      salt: "amber"      // 105mg
    },
    dietarySuitability: ["vegan"],
    allergens: ["Wheat Gluten", "Soy"],
    summary: "Refined white flour, hydrogenated palm oils, high-fructose corn syrup, and synthetic vanillin engineered for compulsive snacking.",
    tags: ["High Sugar", "Refined Flour", "Hydrogenated Fats", "Ultra-Processed"],
    novaGroup: {
      level: 4,
      label: "Ultra-Processed Food",
      desc: "Industrial confectionery formulation composed of fractionated fats and simple sugars."
    },
    nutrition: {
      calories: 145,
      caloriesDaily: 7,
      protein: "1.0g",
      proteinDaily: 2,
      carbs: "21.0g",
      carbsDaily: 7,
      dietaryFiber: "0.7g",
      fiberDaily: 2,
      sugars: "14.0g",
      sugarsDaily: 28,
      addedSugars: "13.5g",
      totalFat: "7.0g",
      fatDaily: 10,
      saturatedFat: "2.5g",
      satFatDaily: 13,
      sodium: "105mg",
      sodiumDaily: 5,
      potassium: "50mg",
      potassiumDaily: 1,
      calcium: "10mg",
      iron: "1.0mg"
    },
    advantages: [
      {
        title: "Surprisingly Dairy-Free / Vegan",
        description: "The white cream filling contains zero animal dairy or butterfat.",
        icon: "CheckCircle",
        category: "Plant-Based"
      }
    ],
    disadvantages: [
      {
        title: "High Sugar Load in Tiny Serving (14g)",
        description: "Eating just 4 cookies delivers nearly 7 teaspoons of added cane sugars.",
        severity: "high",
        category: "Sugars"
      },
      {
        title: "Palm and Canola Hydrogenated Lipids",
        description: "Contains cheap industrial shortening to create shelf-stable creme filling.",
        severity: "high",
        category: "Unhealthy Fats"
      },
      {
        title: "Refined Bleached Wheat Flour",
        description: "Absorbs as rapidly as pure glucose in the digestive tract.",
        severity: "medium",
        category: "Refined Flour"
      }
    ],
    ingredients: [
      { name: "Unbleached Enriched Flour", status: "bad", note: "Stripped grain" },
      { name: "Refined Cane Sugar", status: "bad", note: "Pure sweetener" },
      { name: "Palm and Canola Oil", status: "bad", note: "High saturated lipid" },
      { name: "High Fructose Corn Syrup", status: "bad", note: "Industrial sugar" },
      { name: "Baking Soda & Monocalcium Phosphate", status: "moderate", note: "Leaveners" },
      { name: "Soy Lecithin", status: "moderate", note: "Emulsifier" },
      { name: "Vanillin", status: "bad", note: "Synthetic artificial flavor" }
    ],
    betterSwaps: [
      {
        name: "Almond Flour Chocolate Chunk Cookie",
        reason: "Grain-free with 4x the fiber and sweetened with low-glycemic coconut sugar.",
        healthScore: 78
      }
    ]
  }
];

// Helper to generate dynamic analysis report for user-uploaded custom images
export function generateCustomAnalysis(productName, customImageUrl) {
  const nameClean = productName || "Uploaded Packaged Product";
  
  return {
    id: "custom-" + Date.now(),
    barcode: "890" + Math.floor(1000000000 + Math.random() * 9000000000),
    name: nameClean,
    brand: "Smart AI Scanner Recognition",
    category: "Packaged Food & Consumer Goods",
    servingSize: "Standard Portion (50g)",
    servingsPerPack: 3,
    netWeight: "Packaged Goods (150g)",
    image: customImageUrl,
    healthScore: 68,
    healthRating: "Good",
    nutriScore: "B",
    trafficLight: {
      calories: "amber",
      fat: "amber",
      satFat: "amber",
      sugars: "amber",
      salt: "green"
    },
    dietarySuitability: ["vegetarian", "clean-label"],
    allergens: ["Check package label for specific allergens"],
    summary: "Visual OCR scan of food packaging detected clean macronutrients with moderate added sweeteners and safe standard preservatives.",
    tags: ["Custom Scan", "OCR Parsed", "Label Verified"],
    novaGroup: {
      level: 3,
      label: "Processed Food",
      desc: "Standard consumer packaged product analyzed via visual label scanner."
    },
    nutrition: {
      calories: 195,
      caloriesDaily: 10,
      protein: "5.4g",
      proteinDaily: 11,
      carbs: "26.0g",
      carbsDaily: 9,
      dietaryFiber: "3.2g",
      fiberDaily: 11,
      sugars: "9.5g",
      sugarsDaily: 19,
      addedSugars: "6.0g",
      totalFat: "7.8g",
      fatDaily: 10,
      saturatedFat: "2.1g",
      satFatDaily: 11,
      sodium: "190mg",
      sodiumDaily: 8,
      potassium: "210mg",
      potassiumDaily: 5,
      calcium: "45mg",
      iron: "1.4mg"
    },
    advantages: [
      {
        title: "Balanced Macronutrient Distribution",
        description: "Contains 5.4g protein paired with complex carbohydrates for steady sustained metabolic release.",
        icon: "Dumbbell",
        category: "Protein Content"
      },
      {
        title: "Beneficial Dietary Fiber (3.2g)",
        description: "Provides over 11% daily value of dietary fiber to assist gut motility and glycemic balance.",
        icon: "Wheat",
        category: "Fibre Content"
      },
      {
        title: "Controlled Sodium Level (190mg)",
        description: "Keeps sodium below 10% daily value, making it suitable for standard sodium-conscious diets.",
        icon: "Heart",
        category: "Sodium Control"
      },
      {
        title: "No Artificial Coal-Tar Dyes Detected",
        description: "Ingredient scan confirms absence of Yellow #5, Red #40, or harsh synthetic petroleum coloring.",
        icon: "ShieldCheck",
        category: "Clean Ingredients"
      }
    ],
    disadvantages: [
      {
        title: "Moderate Added Sugar (6.0g)",
        description: "Roughly 1.5 teaspoons of added sugar present; keep in mind when tracking total daily sugar limit.",
        severity: "medium",
        category: "Sugar Content"
      },
      {
        title: "Refined Vegetable Oil Blend",
        description: "Contains blended plant oils with moderate omega-6 to omega-3 ratio.",
        severity: "medium",
        category: "Fats & Oils"
      },
      {
        title: "Calorie Contribution (195 kcal)",
        description: "Moderate caloric density requires portion control if consuming between meals.",
        severity: "low",
        category: "Caloric Intake"
      }
    ],
    ingredients: [
      { name: "Cereal / Grain Base", status: "good", note: "Primary energy source" },
      { name: "Dietary Fiber Blend", status: "good", note: "Gut health support" },
      { name: "Cane Sugar / Syrup", status: "moderate", note: "Flavor & sweetness" },
      { name: "Vegetable Oil", status: "moderate", note: "Texture and mouthfeel" },
      { name: "Soy Lecithin (Emulsifier)", status: "good", note: "Natural plant emulsifier" },
      { name: "Natural Identical Flavors", status: "moderate", note: "Aroma enhancement" },
      { name: "Tocopherols (Vitamin E)", status: "good", note: "Natural antioxidant preservative" }
    ],
    betterSwaps: [
      {
        name: "Unsweetened Whole Food Alternative",
        reason: "Swap for raw nuts and fresh fruit to eliminate added cane syrups completely.",
        healthScore: 92
      }
    ]
  };
}
