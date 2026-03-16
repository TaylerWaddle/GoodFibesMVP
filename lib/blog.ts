export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  tags: string[];
  relatedProduct?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "gut-brain-axis-explained",
    title: "The Gut-Brain Axis: Why Your Second Brain Controls Everything",
    excerpt:
      "Your gut houses 100 million neurons and produces 90% of your body's serotonin. Here's why healing your gut might be the most important thing you do for your mental health.",
    content: `
## The Enteric Nervous System: Your Body's Hidden Command Center

Most people think of the brain as the body's headquarters — and it is, but it has a powerful co-pilot most of us have never been introduced to. The enteric nervous system (ENS), sometimes called the "second brain," is a complex network of approximately 100 million neurons embedded in the lining of your gastrointestinal tract.

This isn't a metaphor. Your gut literally thinks.

The ENS communicates bidirectionally with the central nervous system (CNS) via the vagus nerve — a superhighway of information running between your brainstem and your intestines. What happens in your gut doesn't stay in your gut. It shapes your mood, your immune response, your energy levels, and even your decision-making.

## Serotonin: The Gut Hormone

Here's a fact that reframes everything: approximately 90–95% of your body's serotonin — the neurotransmitter associated with mood, well-being, and happiness — is produced not in the brain, but in the gut. Specifically, by specialized cells in the intestinal lining called enterochromaffin cells.

This means that gut inflammation, a depleted microbiome, or poor dietary fiber intake directly impairs your body's capacity to produce the molecules responsible for emotional regulation. Depression, anxiety, and brain fog often have a gut origin.

## The Microbiome as Mediator

The 38 trillion microorganisms living in your gut (a number that actually exceeds your human cells) don't just digest food. They:

- Synthesize neurotransmitters (GABA, dopamine precursors, serotonin)
- Regulate immune activation and systemic inflammation
- Produce short-chain fatty acids (SCFAs) that fuel colon cells and cross the blood-brain barrier
- Modulate the HPA axis (your stress-response system)

When the microbiome is diverse and well-fed — particularly with prebiotic fiber — this system hums. When it's depleted by antibiotics, processed foods, chronic stress, or sleep deprivation, the downstream effects are measurable in both physiology and psychology.

## How to Support the Gut-Brain Axis

**1. Feed your bacteria daily.** Prebiotic fibers — inulin, FOS, acacia fiber — selectively feed Bifidobacterium and Lactobacillus species. Aim for 25–38g of fiber daily.

**2. Manage inflammation.** Chronic low-grade gut inflammation disrupts the intestinal barrier ("leaky gut"), allowing bacterial byproducts to enter systemic circulation and trigger neuroinflammation. Curcumin, omega-3s, and adaptogenic mushrooms like Chaga and Turkey Tail help resolve this.

**3. Reduce cortisol.** The gut-brain axis runs in both directions — chronic stress degrades the gut lining and shifts the microbiome toward inflammatory species. Adaptogens like Ashwagandha (KSM-66®) and Reishi physically lower cortisol.

**4. Diversify your microbiome.** Eat 30+ different plant foods per week. Each plant brings a unique fiber that feeds a different microbial species. Diversity = resilience.

**5. Consider targeted supplementation.** A prebiotic + probiotic + adaptogenic mushroom stack addresses all three layers: feeding good bacteria, repopulating diversity, and reducing intestinal inflammation.

## The Bottom Line

Your gut is not just a digestive organ. It is an endocrine organ, an immune organ, and a neurological organ. The research on the gut-brain axis is one of the most compelling frontiers in modern medicine — and the intervention is elegant in its simplicity: feed your gut well, and your brain follows.

This is exactly why GoodFibes was formulated the way it was. Every ingredient targets this axis intentionally.
    `,
    author: "Dr. Sarah Chen",
    authorRole: "Nutritional Biochemist",
    date: "2024-02-12",
    readTime: "8 min read",
    category: "Gut Health",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
    tags: ["gut health", "microbiome", "serotonin", "gut-brain axis", "mental health"],
    relatedProduct: "goodfibes-original",
  },
  {
    id: "2",
    slug: "lions-mane-neuroplasticity",
    title: "Lion's Mane & Neuroplasticity: The Mushroom That Regrows Your Brain",
    excerpt:
      "Hericium erinaceus is the only edible mushroom known to stimulate Nerve Growth Factor synthesis. Here's what the research actually says.",
    content: `
## What Is Lion's Mane?

Hericium erinaceus — known as Lion's Mane — is a culinary and medicinal mushroom that has been used in traditional Chinese medicine for centuries as a tonic for the digestive system and nervous system. In recent decades, Western science has begun validating what Asian practitioners have long known: this mushroom has a unique and remarkable ability to support brain health.

## The NGF Connection

The core mechanism of Lion's Mane's cognitive benefit is its effect on Nerve Growth Factor (NGF) — a protein that plays a critical role in the growth, maintenance, and survival of neurons.

NGF doesn't easily cross the blood-brain barrier when supplemented directly. But the bioactive compounds in Lion's Mane — specifically hericenones (from the fruiting body) and erinacines (from the mycelium) — do cross the blood-brain barrier, and they stimulate the brain's own production of NGF.

This is significant. Declining NGF is associated with neurodegenerative conditions including Alzheimer's and Parkinson's disease. Compounds that safely upregulate endogenous NGF production represent one of the most promising frontiers in neuroprotection.

## Clinical Evidence

A randomized, double-blind, placebo-controlled study published in *Phytotherapy Research* (2009) found that adults aged 50–80 with mild cognitive impairment showed significant improvements in cognitive function scores after 16 weeks of Lion's Mane supplementation (3g/day), with no adverse effects. Cognitive scores declined again after supplementation stopped — confirming the causal relationship.

A 2019 study in the *Journal of Medicinal Food* found Lion's Mane reduced anxiety and depression symptoms in a group of women over a 4-week period, potentially through its anti-inflammatory effects on the hippocampus and its role in serotonin precursor production.

## Practical Implications

For everyday cognitive performance, the implications are clear:

- **Memory:** NGF supports the hippocampus, the brain's primary memory consolidation center
- **Focus:** Anti-inflammatory effects reduce neuroinflammation that creates "brain fog"
- **Neuroprotection:** Long-term NGF upregulation may protect against age-related cognitive decline
- **Mood:** Possible serotonergic effects via gut-brain axis modulation

## Dosage and Form

Research suggests 500mg–3g of extract per day, depending on concentration. Look for fruiting body extracts (not just mycelium on grain) with standardized beta-glucan content. Higher extract ratios (8:1, 10:1) deliver more active compounds per gram.

The Focus Blend uses a full-spectrum 8:1 fruiting body extract at 1000mg per serving — a meaningful dose aligned with the clinical literature.
    `,
    author: "Marcus Webb",
    authorRole: "Integrative Health Researcher",
    date: "2024-01-28",
    readTime: "6 min read",
    category: "Cognition",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    tags: ["lion's mane", "neuroplasticity", "NGF", "brain health", "nootropics"],
    relatedProduct: "focus-blend",
  },
  {
    id: "3",
    slug: "ashwagandha-cortisol-stress",
    title: "Ashwagandha & Cortisol: The Clinical Evidence for Stress Reduction",
    excerpt:
      "KSM-66® Ashwagandha is one of the most clinically studied adaptogens on earth. Here's what the double-blind trials actually show.",
    content: `
## The Cortisol Problem

Cortisol is not inherently bad. In short bursts — triggered by genuine threats — it's life-saving. The problem is that our modern environment generates chronic, low-grade cortisol elevation through sources our nervous systems weren't designed to handle: notifications, deadlines, financial stress, sleep debt, and processed food.

Chronically elevated cortisol:
- Degrades memory and hippocampal volume
- Suppresses immune function
- Disrupts sleep architecture (reducing deep sleep and REM)
- Elevates blood sugar and promotes fat storage
- Damages the gut lining and shifts the microbiome
- Accelerates cellular aging via telomere shortening

The stakes of chronic stress aren't abstract — they're physiological, measurable, and accumulative.

## Enter Ashwagandha

Withania somnifera — Ashwagandha — is a root native to India and North Africa that has been central to Ayurvedic medicine for over 3,000 years. Its primary active compounds, withanolides, are steroidal lactones that interact with the HPA axis (hypothalamic-pituitary-adrenal axis) — the system that governs cortisol release.

Modern science has confirmed what traditional practitioners observed empirically: Ashwagandha reduces cortisol. Measurably. Consistently. At clinical doses.

## The KSM-66® Advantage

Not all Ashwagandha extracts are equal. KSM-66® is the highest-concentration full-spectrum root extract available, with the largest portfolio of clinical evidence:

**Key studies:**

- A 2012 randomized, double-blind, placebo-controlled trial (*Indian Journal of Psychological Medicine*) found 300mg KSM-66® twice daily reduced serum cortisol by 27.9% over 60 days
- A 2019 study found 600mg/day improved sleep quality scores by 72%, sleep onset latency by 29 minutes, and sleep efficiency from 75% to 83%
- A 2021 trial demonstrated significant reductions in anxiety (HAM-A scale), stress (PSS), and cortisol with 600mg/day over 8 weeks

The effects are not subtle. They're clinically significant and reproducible.

## What This Means in Practice

- **Acute stress:** Less reactive nervous system, lower perceived anxiety in real-time
- **Sleep:** Faster sleep onset, more time in deep sleep, better next-day recovery
- **Cognitive function:** Cortisol-mediated memory impairment is reduced
- **Body composition:** Lower cortisol means lower cortisol-driven fat storage, particularly visceral
- **Mood:** HPA axis normalization creates a stable emotional baseline

## Calm Blend Formulation Rationale

The Calm Blend uses KSM-66® at 600mg per serving — the dose validated in multiple clinical trials. Combined with Reishi's nervous system modulation and Magnesium Glycinate's GABA support, the effect on the evening stress-recovery window is comprehensive and measurable.

This isn't relaxation marketing. It's physiology.
    `,
    author: "Dr. Priya Nair",
    authorRole: "Functional Medicine Physician",
    date: "2024-01-15",
    readTime: "7 min read",
    category: "Stress & Recovery",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    tags: ["ashwagandha", "cortisol", "stress", "sleep", "adaptogens"],
    relatedProduct: "calm-blend",
  },
  {
    id: "4",
    slug: "prebiotic-fiber-microbiome",
    title: "Prebiotic Fiber: The Most Underrated Supplement You're Not Taking",
    excerpt:
      "Probiotics get all the attention. But without prebiotic fiber to feed them, they're guests at an empty restaurant. Here's how to actually build a thriving microbiome.",
    content: `
## Probiotics vs. Prebiotics: The Missing Piece

The probiotic supplement market exceeds $7 billion annually. Yet the majority of probiotic research shows that supplemented bacteria — however numerous — do not permanently colonize the gut. They pass through.

This doesn't mean probiotics are useless. They provide transient benefits: immune modulation, competitive exclusion of pathogens, temporary production of beneficial metabolites. But without the substrate to survive and thrive, they're temporary visitors.

Prebiotic fiber is the substrate. It's what transforms a probiotic supplement from a short-term visitor into something that actually restructures the gut ecosystem.

## What Are Prebiotics?

Prebiotics are dietary fibers that the human body cannot digest — but specific beneficial bacteria can. When these fibers reach the colon, resident bacteria ferment them, producing:

- **Short-chain fatty acids (SCFAs):** Butyrate, propionate, and acetate — the primary fuel source for colonocytes (colon cells) and key modulators of systemic inflammation
- **Neurotransmitter precursors:** Some SCFAs cross the blood-brain barrier and influence mood and cognition
- **Immune signals:** SCFAs regulate T-regulatory cell development, helping prevent autoimmune overactivation

The most well-researched prebiotic fibers include:

- **Inulin/FOS (fructooligosaccharides):** Selectively feeds Bifidobacterium — one of the most protective genera in the human gut
- **Acacia fiber:** Extremely gentle, ferments slowly (reducing gas), feeds a broad range of beneficial species
- **Beta-glucans:** Found in oats and medicinal mushrooms — feed Lactobacillus and modulate immune activation via intestinal macrophages

## The Diversity Imperative

Research from the American Gut Project — the largest citizen science microbiome study ever conducted — found a single, striking predictor of microbiome health: dietary plant diversity.

People who ate 30+ different plant foods per week had dramatically more diverse microbiomes than those who ate 10 or fewer — regardless of whether they were vegan, omnivore, or anything else. Diversity, not any single food, was the signal.

This is the prebiotic argument in a nutshell: different fibers feed different bacteria. The more types of fiber you consume, the more diverse your microbiome becomes.

## Practical Dosing

Research suggests 5–10g of prebiotic fiber per day as an effective supplemental dose for microbiome modulation, in addition to dietary fiber from whole foods. The GoodFibes Original and Gut + Energy Mix provide 6–8g per serving specifically chosen for their complementary fermentation profiles.

Start slow if you're new to fiber supplementation — a sudden large increase can cause temporary bloating as your bacteria adjust. This is normal and resolves within 1–2 weeks.

## The Long Game

A diverse, well-fed microbiome isn't a quick fix. It's an infrastructure investment. The benefits — reduced inflammation, better immune regulation, improved mood, more stable energy, clearer skin — compound over weeks and months of consistent feeding. Think of prebiotic fiber as the daily maintenance of your most important ecosystem.
    `,
    author: "James Okafor",
    authorRole: "Microbiome Researcher, MSc",
    date: "2024-02-05",
    readTime: "9 min read",
    category: "Gut Health",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    tags: ["prebiotics", "microbiome", "fiber", "gut health", "probiotics"],
    relatedProduct: "gut-energy-mix",
  },
  {
    id: "5",
    slug: "cordyceps-energy-performance",
    title: "Cordyceps: The Performance Mushroom Behind Elite Athletes",
    excerpt:
      "Used by Chinese Olympic teams in the 1990s, Cordyceps militaris is now backed by over two decades of modern research on VO2 max, ATP production, and cellular energy.",
    content: `
## The Origin Story

In 1993, the Chinese women's track and field team shattered three world records at the Chinese National Games. When asked about their training secret, their coach credited a tonic made from Cordyceps mushrooms. The athletic world was skeptical. The scientific world got curious.

Three decades later, Cordyceps militaris has one of the most robust evidence bases of any adaptogenic mushroom for athletic performance and cellular energy production.

## How Cordyceps Increases Energy

The mechanism is elegant. Cordyceps increases adenosine triphosphate (ATP) production — specifically in the mitochondria of muscle cells. ATP is your body's universal energy currency. Every contraction, every nerve signal, every metabolic process runs on ATP.

Cordyceps accomplishes this through two primary pathways:

**1. Adenosine receptor modulation:** The primary bioactive compound, cordycepin (3'-deoxyadenosine), mimics adenosine and interacts with adenosine receptors on mitochondria, increasing their efficiency and ATP output.

**2. VO2 max improvement:** Multiple studies show Cordyceps increases maximal oxygen uptake (VO2 max) — the gold standard measure of aerobic capacity — by improving oxygen utilization at the cellular level, not just at the respiratory level.

## The Research

- A 2010 randomized, double-blind, placebo-controlled study found supplementation with Cordyceps improved VO2 max by 7% and ventilatory threshold by 11% in healthy adults over 12 weeks
- A 2016 study in the *Journal of Dietary Supplements* showed 3 weeks of supplementation improved time-to-exhaustion during high-intensity exercise
- Research published in *Nutrients* found Cordyceps supplementation reduced lactic acid accumulation during exercise — meaning less burning sensation, more endurance

## Beyond the Gym

The ATP-boosting mechanism doesn't care whether you're an athlete or just someone who wants more energy at 3pm without reaching for another coffee.

- **Mental energy:** Neurons are among the most ATP-hungry cells in the body. Better mitochondrial function = clearer cognition
- **Immune function:** Immune cells require enormous ATP to mount responses
- **Recovery:** ATP powers cellular repair processes post-exercise and post-stress

## The Focus Blend Application

The Focus Blend includes 750mg of Cordyceps militaris 10:1 extract — delivering the equivalent of 7.5g of raw mushroom per serving. Combined with Lion's Mane and L-Theanine, the result is clean, non-stimulant energy paired with focused calm.

No caffeine required.
    `,
    author: "Alex Torres",
    authorRole: "Sports Nutritionist, CSCS",
    date: "2024-01-22",
    readTime: "6 min read",
    category: "Performance",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    tags: ["cordyceps", "energy", "ATP", "performance", "mushrooms"],
    relatedProduct: "focus-blend",
  },
  {
    id: "6",
    slug: "intentional-living-morning-routine",
    title: "The Intentional Morning: A Blueprint for Biohackers",
    excerpt:
      "The first 90 minutes of your day sets the neurological tone for everything that follows. Here's a research-backed morning protocol that doesn't require 5am wake-ups.",
    content: `
## Why Mornings Matter More Than You Think

The first 90 minutes after waking represent a critical window in which your brain's default mode network is recalibrating, cortisol is naturally (and healthily) elevated to promote alertness, and your circadian biology is synchronizing to light and movement inputs.

What you do in this window — or don't do — creates a physiological baseline that influences focus, mood, appetite, and stress reactivity for the rest of the day. This isn't productivity culture philosophy. It's chronobiology.

## The Core Protocol

### 1. Light First (0–10 minutes)
Get natural light — ideally sunlight — into your eyes within the first 15 minutes of waking. This triggers the suprachiasmatic nucleus (your master circadian clock) to release a cortisol pulse that promotes wakefulness and sets the 12–16 hour timer for melatonin release at night.

No sunlight? 10,000 lux light therapy panels work. Screens don't.

### 2. Hydration Before Stimulants (10–20 minutes)
Your cortisol is already your natural stimulant. Delay caffeine by 90–120 minutes to let that natural cortisol peak pass without stacking a caffeine hit on top of it (which causes tolerance and crashes). Start with 16–20 oz of water, ideally with a small amount of sea salt for electrolytes.

This is where your GoodFibes morning ritual fits perfectly — mixed into water, it delivers prebiotic fiber, adaptogens, and mushrooms on an empty stomach for maximum absorption.

### 3. Movement (20–50 minutes)
Any movement, even 10 minutes of walking, triggers BDNF (brain-derived neurotrophic factor) — the protein that promotes neurogenesis and learning. Morning movement also depletes residual adrenaline from any nocturnal stress response and accelerates cortisol clearance.

You don't need a gym. Walk outside if you can — you get the light and the movement simultaneously.

### 4. Cold (optional but powerful)
1–3 minutes of cold exposure (cold shower, cold plunge) triggers a significant and sustained release of norepinephrine and dopamine — sometimes lasting 3–4 hours. Andrew Huberman's research at Stanford shows a 250–300% increase in dopamine that plateaus rather than crashes.

Cold is not a biohack gimmick. It's one of the most powerful free tools in your protocol.

### 5. Focused Work Block (60–90 min in)
After light, hydration, movement, and (optionally) cold, your neurochemistry is primed. This is your highest-quality cognitive window. Protect it. No meetings, no email, no social media — just the work that requires your actual brain.

## The Philosophy Behind the Protocol

Intentional living isn't about optimizing every second. It's about designing a handful of high-leverage inputs so that the rest of your day — with all its unpredictability — starts from a position of neurological strength rather than deficit.

That's the GoodFibes philosophy applied to time: a few intentional choices, compounded daily, that change everything.
    `,
    author: "Jordan Blake",
    authorRole: "Wellness Coach & Researcher",
    date: "2024-02-19",
    readTime: "7 min read",
    category: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    tags: ["morning routine", "biohacking", "circadian rhythm", "intentional living"],
    relatedProduct: "goodfibes-original",
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}
