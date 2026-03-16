export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  price: number;
  priceId: string; // Stripe price ID placeholder
  image: string;
  badge?: string;
  category: string;
  servings: number;
  ingredients: Ingredient[];
  fullIngredients: string[]; // flat label-style ingredient list
  benefits: string[];
  benefitDetails: BenefitDetail[];
  nutritionFacts: NutritionFact[];
  howToUse: string;
  stacksWith?: string[]; // slugs of complementary products
  featured: boolean;
}

export interface Ingredient {
  name: string;
  amount: string;
  benefit: string;
}

export interface BenefitDetail {
  system: string;   // health system label, e.g. "Gut Health"
  icon: string;     // emoji for quick visual scanning
  headline: string; // short benefit claim
  description: string; // one-sentence mechanism
}

export interface NutritionFact {
  label: string;
  value: string;
  dv?: string;
}

export const products: Product[] = [
  {
    id: "1",
    slug: "goodfibes-original",
    name: "GoodFibes Original",
    tagline: "Your daily ritual for gut health & whole-body vitality",
    description:
      "A science-backed drink powder blend of prebiotic fiber, adaptogenic mushrooms, and superfoods. One scoop. Every day. Feel the difference.",
    longDescription:
      "GoodFibes Original was formulated at the intersection of ancestral wisdom and modern nutritional science. Every ingredient is chosen for its synergistic effect on the gut-brain axis — because when your gut thrives, everything else follows. Smooth, earthy, and subtly sweet, it mixes effortlessly into water, smoothies, or your morning ritual of choice.",
    price: 54.99,
    priceId: "price_goodfibes_original_placeholder",
    image:
      "https://images.unsplash.com/photo-1612197527762-8cfb4b634a86?w=800&q=80",
    badge: "Best Seller",
    category: "Foundation",
    servings: 30,
    ingredients: [
      {
        name: "Organic Inulin (Chicory Root)",
        amount: "5g",
        benefit: "Feeds beneficial gut bacteria, improves bowel regularity",
      },
      {
        name: "Organic Lion's Mane Mushroom",
        amount: "500mg",
        benefit: "Supports nerve growth factor, cognitive clarity",
      },
      {
        name: "Organic Reishi Mushroom",
        amount: "400mg",
        benefit: "Adaptogenic stress modulation, immune support",
      },
      {
        name: "Organic Acacia Fiber",
        amount: "3g",
        benefit: "Prebiotic, gentle on digestion, feeds Lactobacillus",
      },
      {
        name: "Organic Ashwagandha (KSM-66®)",
        amount: "300mg",
        benefit: "Cortisol reduction, resilience to stress",
      },
      {
        name: "Organic Turmeric (95% Curcuminoids)",
        amount: "200mg",
        benefit: "Anti-inflammatory, gut lining support",
      },
      {
        name: "Black Pepper Extract (BioPerine®)",
        amount: "5mg",
        benefit: "Increases curcumin bioavailability by 2000%",
      },
    ],
    fullIngredients: [
      "Organic Inulin (Chicory Root)",
      "Organic Acacia Fiber",
      "Organic Lion's Mane Mushroom Extract (Hericium erinaceus, 8:1)",
      "Organic Reishi Mushroom Extract (Ganoderma lucidum, 16:1)",
      "Organic Ashwagandha Root Extract (KSM-66®, Withania somnifera)",
      "Organic Turmeric Root Extract (95% Curcuminoids)",
      "Black Pepper Fruit Extract (BioPerine®, 95% Piperine)",
      "Organic Coconut Milk Powder",
      "Organic Cacao Powder",
      "Himalayan Pink Salt",
    ],
    benefits: [
      "Supports a thriving gut microbiome",
      "Reduces bloating and digestive discomfort",
      "Enhances mental clarity and focus",
      "Balances stress response and cortisol",
      "Bolsters immune system function",
      "Anti-inflammatory whole-body support",
    ],
    benefitDetails: [
      {
        system: "Gut Health",
        icon: "🌿",
        headline: "Feeds your microbiome daily",
        description:
          "8g of prebiotic fiber per serving selectively nourishes Bifidobacterium and Lactobacillus — the most protective bacterial genera in human gut ecology.",
      },
      {
        system: "Brain & CNS",
        icon: "🧠",
        headline: "Supports the gut-brain axis",
        description:
          "Lion's Mane stimulates Nerve Growth Factor (NGF) synthesis, while the gut-brain signaling pathway carries microbiome-derived serotonin precursors to the CNS.",
      },
      {
        system: "Immune System",
        icon: "🛡️",
        headline: "70% of immunity lives in your gut",
        description:
          "Reishi beta-glucans modulate gut-associated lymphoid tissue (GALT), enhancing innate immune surveillance without overstimulating inflammatory pathways.",
      },
      {
        system: "Stress & HPA Axis",
        icon: "⚖️",
        headline: "Physically lowers cortisol",
        description:
          "KSM-66® Ashwagandha at 300mg/day modulates the HPA axis, reducing baseline cortisol and improving resilience to acute stressors.",
      },
      {
        system: "Inflammation",
        icon: "🔥",
        headline: "Resolves low-grade gut inflammation",
        description:
          "Turmeric's 95% curcuminoid extract inhibits NF-κB inflammatory signaling in the gut lining; BioPerine® increases bioavailability 20-fold.",
      },
      {
        system: "Energy & Metabolism",
        icon: "⚡",
        headline: "Steady energy via gut-liver axis",
        description:
          "Short-chain fatty acids produced from prebiotic fermentation fuel colonocytes and influence hepatic glucose metabolism for stable energy output.",
      },
    ],
    nutritionFacts: [
      { label: "Serving Size", value: "1 Scoop (12g)", dv: "" },
      { label: "Calories", value: "35", dv: "" },
      { label: "Total Carbohydrate", value: "9g", dv: "3%" },
      { label: "Dietary Fiber", value: "8g", dv: "29%" },
      { label: "Total Sugars", value: "1g", dv: "" },
      { label: "Protein", value: "1g", dv: "2%" },
      { label: "Sodium", value: "15mg", dv: "1%" },
    ],
    howToUse:
      "Mix one scoop into 10–12 oz of cold or warm water, juice, or a smoothie. Best taken in the morning on an empty stomach or with a light meal. Consistent daily use delivers the most benefit.",
    stacksWith: ["focus-blend", "calm-blend"],
    featured: true,
  },
  {
    id: "2",
    slug: "focus-blend",
    name: "Focus Blend",
    tagline: "Sharpen your mind. Own your day.",
    description:
      "Lion's Mane, Cordyceps, and Maca converge in a precision nootropic powder engineered for sustained focus, deep cognition, and natural energy — no crash, no jitters.",
    longDescription:
      "Whether you're deep in a creative sprint, navigating a demanding workday, or studying for the long haul — Focus Blend is your cognitive edge. Lion's Mane stimulates nerve growth factor for long-term brain health. Cordyceps fuels cellular ATP production for clean energy. Maca root balances hormones and drives motivation. Together, they create a flow state you can count on.",
    price: 59.99,
    priceId: "price_focus_blend_placeholder",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
    badge: "New",
    category: "Cognition",
    servings: 30,
    ingredients: [
      {
        name: "Organic Lion's Mane Mushroom (8:1 Extract)",
        amount: "1000mg",
        benefit: "NGF synthesis, memory, neuroplasticity",
      },
      {
        name: "Organic Cordyceps Militaris (10:1 Extract)",
        amount: "750mg",
        benefit: "VO2 max, ATP production, stamina",
      },
      {
        name: "Organic Maca Root (Black)",
        amount: "500mg",
        benefit: "Hormonal balance, libido, motivation",
      },
      {
        name: "Organic Bacopa Monnieri (50% Bacosides)",
        amount: "300mg",
        benefit: "Memory consolidation, learning speed",
      },
      {
        name: "L-Theanine",
        amount: "200mg",
        benefit: "Alpha-wave generation, calm alertness",
      },
      {
        name: "Vitamin B12 (Methylcobalamin)",
        amount: "500mcg",
        benefit: "Neurological function, energy metabolism",
      },
    ],
    fullIngredients: [
      "Organic Lion's Mane Mushroom Fruiting Body Extract (Hericium erinaceus, 8:1)",
      "Organic Cordyceps Militaris Fruiting Body Extract (10:1)",
      "Organic Maca Root Extract (Black, Lepidium meyenii)",
      "Organic Bacopa Monnieri Extract (50% Bacosides)",
      "L-Theanine (Suntheanine®)",
      "Methylcobalamin (Vitamin B12)",
      "Organic Mesquite Pod Powder",
      "Organic Lucuma Powder",
      "Organic Coconut Milk Powder",
      "Himalayan Pink Salt",
    ],
    benefits: [
      "Sustained focus without caffeine crashes",
      "Enhanced memory and recall",
      "Increased natural energy and stamina",
      "Promotes long-term brain health",
      "Supports neuroplasticity and learning",
      "Hormonal balance and motivation boost",
    ],
    benefitDetails: [
      {
        system: "Brain & CNS",
        icon: "🧠",
        headline: "Stimulates Nerve Growth Factor",
        description:
          "Lion's Mane hericenones and erinacines cross the blood-brain barrier and upregulate endogenous NGF — the protein that governs neuron survival and repair.",
      },
      {
        system: "Energy & ATP",
        icon: "⚡",
        headline: "Clean cellular energy, no stimulants",
        description:
          "Cordyceps cordycepin increases mitochondrial ATP output in muscle and neural tissue, delivering measurable VO2 max gains without adrenal stimulation.",
      },
      {
        system: "Memory & Learning",
        icon: "📚",
        headline: "Accelerates memory consolidation",
        description:
          "Bacopa Monnieri at 50% bacosides improves synaptic communication in the hippocampus, significantly increasing learning speed in clinical trials.",
      },
      {
        system: "Calm Focus",
        icon: "🎯",
        headline: "Alpha waves without sedation",
        description:
          "L-Theanine at 200mg promotes alpha-wave activity in the prefrontal cortex — the neurological signature of focused, calm, creative attention.",
      },
      {
        system: "Hormonal Balance",
        icon: "⚖️",
        headline: "Motivation and drive",
        description:
          "Black Maca root supports dopaminergic pathways and hypothalamic-pituitary hormone balance, directly influencing motivation, mood, and reproductive vitality.",
      },
      {
        system: "Neuroprotection",
        icon: "🛡️",
        headline: "Long-term brain health",
        description:
          "Sustained NGF upregulation from Lion's Mane may protect against age-related neurodegeneration by maintaining hippocampal volume and synaptic density.",
      },
    ],
    nutritionFacts: [
      { label: "Serving Size", value: "1 Scoop (10g)", dv: "" },
      { label: "Calories", value: "25", dv: "" },
      { label: "Total Carbohydrate", value: "5g", dv: "2%" },
      { label: "Dietary Fiber", value: "1g", dv: "4%" },
      { label: "Protein", value: "2g", dv: "4%" },
      { label: "Vitamin B12", value: "500mcg", dv: "20833%" },
      { label: "Sodium", value: "5mg", dv: "0%" },
    ],
    howToUse:
      "Mix one scoop into 8–10 oz of water or your preferred beverage. Best taken in the morning or before mentally demanding work. Can be stacked with GoodFibes Original for full-spectrum daily support.",
    stacksWith: ["goodfibes-original", "gut-energy-mix"],
    featured: true,
  },
  {
    id: "3",
    slug: "calm-blend",
    name: "Calm Blend",
    tagline: "Breathe deeper. Recover fully. Sleep like you mean it.",
    description:
      "Reishi, Ashwagandha, and Turmeric unite in an evening ritual powder built for deep rest, stress resolution, and whole-body recovery.",
    longDescription:
      "In a world designed to keep you wired, Calm Blend is your counterbalance. Reishi mushroom — revered for centuries as the 'mushroom of immortality' — quiets the nervous system and supports deep, restorative sleep. Ashwagandha at clinical dosage physically lowers cortisol. Turmeric and its curcuminoids resolve the chronic low-grade inflammation that keeps your body in fight-or-flight. This is nervous system care in a glass.",
    price: 57.99,
    priceId: "price_calm_blend_placeholder",
    image:
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&q=80",
    badge: "Staff Pick",
    category: "Recovery",
    servings: 30,
    ingredients: [
      {
        name: "Organic Reishi Mushroom (16:1 Extract)",
        amount: "1000mg",
        benefit: "Nervous system calm, immune modulation, sleep quality",
      },
      {
        name: "Organic Ashwagandha (KSM-66® Full Spectrum)",
        amount: "600mg",
        benefit: "Clinically proven cortisol reduction, anxiety relief",
      },
      {
        name: "Organic Turmeric (95% Curcuminoids)",
        amount: "500mg",
        benefit: "Systemic anti-inflammatory, joint support",
      },
      {
        name: "Magnesium Glycinate",
        amount: "200mg",
        benefit: "Muscle relaxation, GABA support, sleep onset",
      },
      {
        name: "L-Glycine",
        amount: "1000mg",
        benefit: "Lowers core body temperature for sleep, collagen support",
      },
      {
        name: "Black Pepper Extract (BioPerine®)",
        amount: "10mg",
        benefit: "Curcumin bioavailability enhancement",
      },
    ],
    fullIngredients: [
      "Organic Reishi Mushroom Fruiting Body Extract (Ganoderma lucidum, 16:1)",
      "L-Glycine (Free-Form Amino Acid)",
      "Organic Ashwagandha Root Extract (KSM-66®, Withania somnifera)",
      "Organic Turmeric Root Extract (95% Curcuminoids, Curcuma longa)",
      "Magnesium Glycinate (Albion® TRAACS®)",
      "Black Pepper Fruit Extract (BioPerine®, 95% Piperine)",
      "Organic Oat Straw Extract (Avena sativa)",
      "Organic Chamomile Flower Extract",
      "Organic Coconut Milk Powder",
      "Himalayan Pink Salt",
    ],
    benefits: [
      "Clinically effective stress and anxiety relief",
      "Deeper, more restorative sleep",
      "Reduces systemic inflammation",
      "Supports muscle and joint recovery",
      "Balances HPA axis (stress hormone system)",
      "Promotes parasympathetic nervous system activation",
    ],
    benefitDetails: [
      {
        system: "Stress & HPA Axis",
        icon: "⚖️",
        headline: "27.9% cortisol reduction — proven",
        description:
          "KSM-66® at 600mg/day reduced serum cortisol by 27.9% in a double-blind RCT over 60 days (Chandrasekhar et al., 2012, IJPM).",
      },
      {
        system: "Sleep Quality",
        icon: "🌙",
        headline: "Deeper sleep, faster onset",
        description:
          "L-Glycine at 3g lowers core body temperature to initiate sleep; Magnesium Glycinate supports GABA receptor activity for sustained deep-sleep architecture.",
      },
      {
        system: "Nervous System",
        icon: "🧘",
        headline: "Parasympathetic activation",
        description:
          "Reishi triterpenes modulate autonomic nervous system tone toward parasympathetic dominance (rest-and-digest), measurably reducing heart rate variability stress markers.",
      },
      {
        system: "Inflammation",
        icon: "🔥",
        headline: "Resolves chronic inflammation",
        description:
          "Turmeric's curcuminoids inhibit COX-2 and NF-κB inflammatory pathways systemically; BioPerine® ensures full absorption for whole-body anti-inflammatory effect.",
      },
      {
        system: "Immune System",
        icon: "🛡️",
        headline: "Immune modulation, not stimulation",
        description:
          "Reishi beta-glucans intelligently modulate immune response — calming overactive inflammatory states while maintaining adequate immune surveillance.",
      },
      {
        system: "Recovery",
        icon: "💪",
        headline: "Muscle and joint repair",
        description:
          "Magnesium Glycinate reduces muscle cramping and supports overnight protein synthesis; Turmeric accelerates resolution of exercise-induced inflammation.",
      },
    ],
    nutritionFacts: [
      { label: "Serving Size", value: "1 Scoop (11g)", dv: "" },
      { label: "Calories", value: "20", dv: "" },
      { label: "Total Carbohydrate", value: "3g", dv: "1%" },
      { label: "Protein", value: "2g", dv: "4%" },
      { label: "Magnesium", value: "200mg", dv: "48%" },
      { label: "Sodium", value: "10mg", dv: "0%" },
    ],
    howToUse:
      "Mix one scoop into 8 oz of warm water, herbal tea, or warm oat milk 30–60 minutes before bed. The warmth enhances the calming effect. Can also be taken mid-afternoon to counteract a stressful day.",
    stacksWith: ["goodfibes-original", "gut-energy-mix"],
    featured: true,
  },
  {
    id: "4",
    slug: "gut-energy-mix",
    name: "Gut + Energy Mix",
    tagline: "Feed your microbiome. Fuel your metabolism.",
    description:
      "A comprehensive gut-ecology formula combining clinical-dose prebiotics, multi-strain probiotics, and adaptogenic mushrooms for digestion, metabolism, and immune resilience.",
    longDescription:
      "Your gut microbiome is the foundation of your immune system, metabolic rate, and even your mood. The Gut + Energy Mix delivers a three-layer approach: prebiotic fiber to feed beneficial bacteria, a 50-billion CFU probiotic blend to repopulate and diversify, and adaptogenic mushrooms to modulate the inflammatory environment in the gut lining. The result is a thriving inner ecosystem that powers every system in your body.",
    price: 62.99,
    priceId: "price_gut_energy_placeholder",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    badge: "Advanced Formula",
    category: "Gut Health",
    servings: 30,
    ingredients: [
      {
        name: "Organic Inulin + FOS Blend",
        amount: "6g",
        benefit: "Selective prebiotic for Bifidobacterium and Lactobacillus",
      },
      {
        name: "Multi-Strain Probiotic Blend (50B CFU)",
        amount: "50B CFU",
        benefit:
          "L. acidophilus, B. longum, L. rhamnosus — microbiome diversity",
      },
      {
        name: "Organic Chaga Mushroom Extract",
        amount: "500mg",
        benefit: "Gut lining integrity, antioxidant, immune support",
      },
      {
        name: "Organic Turkey Tail Mushroom",
        amount: "500mg",
        benefit: "PSK/PSP polysaccharides for gut-immune axis",
      },
      {
        name: "Digestive Enzyme Blend",
        amount: "150mg",
        benefit:
          "Amylase, protease, lipase — complete macronutrient breakdown",
      },
      {
        name: "Organic Ginger Root Extract",
        amount: "200mg",
        benefit: "Motility, nausea relief, gut inflammation",
      },
    ],
    fullIngredients: [
      "Organic Inulin (Chicory Root, Cichorium intybus)",
      "Fructooligosaccharides (FOS)",
      "Probiotic Blend: Lactobacillus acidophilus (La-14), Bifidobacterium longum (Bl-05), Lactobacillus rhamnosus (Lr-32), Bifidobacterium breve (Bb-03) — 50 Billion CFU",
      "Organic Chaga Mushroom Fruiting Body Extract (Inonotus obliquus, 8:1)",
      "Organic Turkey Tail Mushroom Fruiting Body Extract (Trametes versicolor, 8:1)",
      "Digestive Enzyme Blend: Amylase, Protease I & II, Lipase, Cellulase, Bromelain, Papain",
      "Organic Ginger Root Extract (5% Gingerols, Zingiber officinale)",
      "Organic Acacia Fiber (Acacia senegal)",
      "Organic Coconut Milk Powder",
      "Himalayan Pink Salt",
    ],
    benefits: [
      "Repopulates and diversifies gut microbiome",
      "Reduces bloating, gas, and digestive discomfort",
      "Supports healthy metabolism and weight management",
      "Strengthens gut-immune barrier",
      "Enhances nutrient absorption",
      "Promotes consistent energy through the day",
    ],
    benefitDetails: [
      {
        system: "Gut Microbiome",
        icon: "🌿",
        headline: "Three-layer microbiome support",
        description:
          "Prebiotics feed, probiotics repopulate, and mushroom polysaccharides modulate — a complete ecosystem approach that addresses all three pillars of microbiome health simultaneously.",
      },
      {
        system: "Digestion",
        icon: "🔄",
        headline: "Complete macronutrient breakdown",
        description:
          "A full-spectrum digestive enzyme blend ensures proteins, fats, and carbohydrates are completely broken down before fermentation — eliminating the bloating caused by undigested food reaching the colon.",
      },
      {
        system: "Immune System",
        icon: "🛡️",
        headline: "Turkey Tail PSK/PSP activation",
        description:
          "Turkey Tail's polysaccharide-K (PSK) and polysaccharide-peptide (PSP) directly activate dendritic cells and NK cells in gut-associated lymphoid tissue — one of the most studied immune modulators in clinical research.",
      },
      {
        system: "Energy & Metabolism",
        icon: "⚡",
        headline: "Gut-liver axis energy production",
        description:
          "A diverse, well-fed microbiome produces short-chain fatty acids that fuel colonocytes and regulate hepatic glucose metabolism — delivering stable, non-stimulant metabolic energy.",
      },
      {
        system: "Inflammation",
        icon: "🔥",
        headline: "Resolves intestinal inflammation",
        description:
          "Chaga's superoxide dismutase (SOD) content and Ginger's 5% gingerols synergistically reduce oxidative stress and prostaglandin-driven inflammation in the gut lining.",
      },
      {
        system: "Nutrient Absorption",
        icon: "📈",
        headline: "Maximize what you eat",
        description:
          "A healthy, diverse microbiome produces vitamins K2, B12, and folate in situ while improving mineral absorption — getting more nutritional value from every meal you eat.",
      },
    ],
    nutritionFacts: [
      { label: "Serving Size", value: "1 Scoop (13g)", dv: "" },
      { label: "Calories", value: "30", dv: "" },
      { label: "Total Carbohydrate", value: "8g", dv: "3%" },
      { label: "Dietary Fiber", value: "6g", dv: "21%" },
      { label: "Total Sugars", value: "1g", dv: "" },
      { label: "Protein", value: "1g", dv: "2%" },
      { label: "Sodium", value: "20mg", dv: "1%" },
    ],
    howToUse:
      "Mix one scoop into 10–12 oz of cool or room-temperature water. Do not use boiling water as it can damage probiotics. Best taken with your first meal of the day for optimal gut integration.",
    stacksWith: ["goodfibes-original", "focus-blend"],
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
