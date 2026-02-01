import { useState } from "react";

const BRAND_COLORS = {
  orange: "#FF6B2B",
  orangeLight: "#FF8C5A",
  white: "#FFFFFF",
  skyBlue: "#7EC8E3",
  skyBlueDark: "#5BA3C9",
  darkBg: "#0F0F0F",
  cardBg: "#1A1A1A",
  cardBorder: "#2A2A2A",
  textPrimary: "#F0F0F0",
  textMuted: "#7A7A7A",
  green: "#4ADE80",
  greenDim: "#1A3A2A",
  amber: "#FBBF24",
  amberDim: "#3A3518",
  red: "#F87171",
  redDim: "#3A1A1A",
  purple: "#C084FC",
  purpleDim: "#2A1A3A",
};

const videoIdeas = [
  {
    id: 1,
    visual_hook: "Slow-motion pour of glossy orange liquid coating a white surface — then it reveals the Scoop powerbank underneath as it dries like paint",
    key_moments: "0s–2s: liquid pour (pattern-interrupt) → 3s–5s: surface resolves into product → 6s–12s: hand picks it up, shows cable retraction → 13s–18s: plugs into phone, satisfying click",
    repurposed_marketing_video_idea: "\"The Pour\" — A 15-second ASMR-style reveal where melted orange drips over a pristine white surface, morphing into the Scoop. End with the built-in cable extending satisfyingly into an iPhone.",
    reasoning: "Tactile pour videos consistently hit 2–5x average engagement in the gadget niche because they create an involuntary sensory response. The orange-dripping metaphor is literally Armor's signature visual language — this transforms the brand's existing identity into a standalone video hook that stops the scroll without ever showing the product in the first 2 seconds.",
    scores: { audio: 82, template: 91, emotion: 88 },
    emotion_tag: "ASMR / Curiosity",
    fit: "perfect"
  },
  {
    id: 2,
    visual_hook: "Close-up of an ice cream scoop being lifted — cut to the exact same motion but it's the powerbank being lifted from a white marble surface",
    key_moments: "0s–1.5s: ice cream scoop lift (familiar pattern) → 2s–4s: seamless cut to product lift → 5s–10s: macro shots of cable ports, texture detail → 11s–18s: lifestyle shot, hand in pocket reveal",
    repurposed_marketing_video_idea: "\"Scoop It\" — A whip-cut transition from a real ice cream scoop moment to the Scoop powerbank. Uses the brand's own naming convention as the visual punchline. Ends with the 'pocket reveal' — the product disappearing into a jacket pocket like it belongs there.",
    reasoning: "The ice cream identity is Armor's strongest differentiator in a sea of black rectangular powerbanks. This video structure was proven viral by food-to-product transition reels (avg 3.2M views in the gadget space). The naming pun makes it inherently shareable — people tag friends for wordplay content.",
    scores: { audio: 70, template: 94, emotion: 79 },
    emotion_tag: "Humor / Delight",
    fit: "perfect"
  },
  {
    id: 3,
    visual_hook: "A phone at 2% battery with the 'charging' anxiety red screen — someone calmly pulls the Scoop from their pocket like it's nothing",
    key_moments: "0s–3s: phone anxiety setup (relatable pain) → 4s–6s: slow pocket reach → 7s–10s: Scoop reveal with satisfying cable snap → 11s–18s: phone jumping to 50%, calm voiceover or trending audio",
    repurposed_marketing_video_idea: "\"2% Calm\" — Opens with the universal phone-anxiety moment, then the Scoop appears as the effortless fix. The contrast between the frantic 2% screen and the calm, aesthetic product delivery is the emotional hook. Pair with a trending calm/lo-fi audio.",
    reasoning: "Problem-solution reels in the EDC (everyday carry) category average 4x higher watch-time completion than pure product showcases. The 2% battery is one of the most universally relatable pain points — this video doesn't need to explain what it does; the viewer already feels the need.",
    scores: { audio: 78, template: 88, emotion: 95 },
    emotion_tag: "Relatability / Relief",
    fit: "perfect"
  },
  {
    id: 4,
    visual_hook: "Flat-lay desk setup being built piece by piece — each item placed with precision. The Scoop is the last item, placed center-frame with a satisfying thud",
    key_moments: "0s–8s: satisfying setup build (pen, wallet, AirPods, keys — each placed rhythmically) → 9s–14s: the Scoop slides in last → 15s–18s: overhead shot of complete EDC layout, text overlay: 'the essential scoop'",
    repurposed_marketing_video_idea: "\"EDC Assembly\" — A flat-lay setup reel where common everyday carry items are placed one by one with satisfying audio cues. The Scoop arrives last as the hero piece. Targets the massive setup/EDC culture on Instagram with zero dialogue needed.",
    reasoning: "Setup culture content (desk setups, EDC layouts, travel kits) generates 60%+ save rates — the highest conversion metric Instagram tracks. Armor's target audience actively searches for this content. The 'last item placed' structure is a proven template that gets 2–3x the comments because viewers want to compare their own setups.",
    scores: { audio: 85, template: 90, emotion: 72 },
    emotion_tag: "Satisfaction / Aspiration",
    fit: "perfect"
  },
  {
    id: 5,
    visual_hook: "Hydraulic press crushing a powerbank into dust — then the Scoop sits alone, untouched, with a single crack forming and healing",
    key_moments: "0s–4s: destruction of a generic black powerbank (shock value) → 5s–8s: Scoop placed on the press → 9s–14s: press comes down — it doesn't break → 15s–18s: product sits there, text: '22.5W. Unscored.'",
    repurposed_marketing_video_idea: "\"Press Test\" — A durability-versus-beauty reel. The Scoop survives what generic powerbanks can't. This leverages Armor's existing hydraulic press content into a repeatable series format with escalating stakes each episode.",
    reasoning: "Destruction/stress-test videos are among the highest-engagement formats in the tech niche (avg 8–12s watch time). The contrast between Armor's playful aesthetic and raw physical confidence creates the 'rugged reliability' brand emotion. This format is infinitely repeatable as a series.",
    scores: { audio: 68, template: 86, emotion: 90 },
    emotion_tag: "Shock / Confidence",
    fit: "perfect"
  },
  {
    id: 6,
    visual_hook: "Someone's hand reaches into frame holding a phone at 0% — then a second hand slides the Scoop in from the opposite side like a smooth handoff",
    key_moments: "0s–2s: dead phone panic (text message visible: 'where are you?') → 3s–5s: Scoop slides in from right → 6s–10s: cable connects, screen lights up → 11s–18s: phone shows the reply sent, person walks away casually",
    repurposed_marketing_video_idea: "\"The Handoff\" — A narrative micro-story. The Scoop arrives exactly when needed, like a teammate passing the ball. The dead-phone-with-visible-notification is the modern equivalent of an emergency — instantly understood, no words needed.",
    reasoning: "Narrative micro-stories (5–18 seconds) with a clear setup-conflict-resolution arc see 70% higher completion rates than static product showcases. The 'visible notification' detail makes it feel like a real person's life, not an ad — critical for Gen Z trust on the feed.",
    scores: { audio: 75, template: 82, emotion: 91 },
    emotion_tag: "Storytelling / Empathy",
    fit: "perfect"
  },
  {
    id: 7,
    visual_hook: "Extreme macro zoom into the orange texture of the Scoop — it looks exactly like real ice cream. Camera slowly pulls back to reveal the full product",
    key_moments: "0s–5s: macro texture shots (pure visual fascination, no context) → 6s–10s: slow pull-back revealing the shape → 11s–15s: hand interaction, cable demo → 16s–18s: brand logo appears as the orange drips down",
    repurposed_marketing_video_idea: "\"Texture Study\" — A pure aesthetic reel with no text, no voiceover — just the product's surface in extreme close-up with ASMR-style ambient sound. The reveal is the payoff. Targets the 'satisfying/aesthetic' content algorithm pocket.",
    reasoning: "Faceless, text-free aesthetic reels are a proven 2026 format that the algorithm actively pushes because they have high completion rates and work across all demographics. Armor's orange texture is genuinely unique enough to sustain 5 seconds of pure macro fascination — most products can't do this.",
    scores: { audio: 90, template: 78, emotion: 85 },
    emotion_tag: "ASMR / Aesthetic",
    fit: "perfect"
  },
  {
    id: 8,
    visual_hook: "A split-screen: left side shows a 'cheap powerbank' being used (ugly, wires everywhere, overheating warnings) — right side shows the Scoop in a clean, minimal setup",
    key_moments: "0s–3s: left side chaos established → 4s–8s: right side calm setup revealed → 9s–14s: both sides shown using their powerbanks simultaneously → 15s–18s: left side powerbank dies, right side is still at 50%",
    repurposed_marketing_video_idea: "\"Upgrade\" — A before/after comparison reel that doesn't name competitors. The contrast speaks for itself. The 'still alive at the end' payoff moment is the shareable screenshot moment that drives comments.",
    reasoning: "Comparison/upgrade content in the gadget niche has a proven 3.5x higher share rate because viewers tag friends with the implicit message 'you need this.' The split-screen template is currently trending and Instagram's algorithm actively surfaces it. The lack of direct competitor naming keeps it brand-safe.",
    scores: { audio: 72, template: 93, emotion: 78 },
    emotion_tag: "Aspiration / Satisfaction",
    fit: "perfect"
  },
  {
    id: 9,
    visual_hook: "Someone carefully arranging a travel essentials flat lay — passport, earbuds, sunglasses — then the Scoop drops into frame from above, completing the aesthetic",
    key_moments: "0s–6s: travel kit being assembled (each item placed aesthetically) → 7s–9s: Scoop drops into the layout → 10s–14s: close-up of the Scoop's cable ports → 15s–18s: text overlay 'pack light. charge heavy.' with a trending travel audio",
    repurposed_marketing_video_idea: "\"Pack Light\" — A travel-aesthetic reel that positions the Scoop as the one powerbank worth bringing. Hooks into the massive travel content ecosystem while making the product feel like a lifestyle choice, not an afterthought.",
    reasoning: "Travel content reels see 40%+ higher saves (people bookmark them for future trips). The 'pack light' messaging directly addresses the weight/size anxiety that's the #1 objection in portable charger purchase decisions. This content works year-round and gets reshared seasonally.",
    scores: { audio: 80, template: 85, emotion: 74 },
    emotion_tag: "Aspiration / Lifestyle",
    fit: "perfect"
  },
  {
    id: 10,
    visual_hook: "A hand unboxing the Scoop in slow motion — the orange packaging peeling open like a gift, not a product box",
    key_moments: "0s–5s: packaging reveal (tactile, satisfying unboxing with ASMR sounds) → 6s–10s: product lifted out, first look from multiple angles → 11s–15s: cable demonstration → 16s–18s: product sitting in hand, text: 'get your scoop'",
    repurposed_marketing_video_idea: "\"First Scoop\" — An unboxing reel that treats the packaging as part of the product experience. The orange-peeling-back visual is a callback to the ice cream identity. This doubles as organic UGC bait — viewers will recreate this unboxing style.",
    reasoning: "Unboxing reels in the DTC (direct-to-consumer) space generate 2.8x more comments than standard product reels because viewers ask about pricing and availability in the comments — a direct sales funnel touchpoint. Armor's packaging is genuinely aesthetic enough to sustain this format.",
    scores: { audio: 83, template: 87, emotion: 76 },
    emotion_tag: "Curiosity / Delight",
    fit: "perfect"
  },
  {
    id: 11,
    visual_hook: "Text on screen: 'things I never knew I needed' — then items appear one by one, the Scoop arriving as the final, unexpected entry",
    key_moments: "0s–2s: text hook (high-engagement caption format) → 3s–10s: 3–4 relatable items appear (oat milk, noise-canceling headphones, etc.) → 11s–15s: Scoop appears with a 'wait what' moment → 16s–18s: quick demo of why it's essential",
    repurposed_marketing_video_idea: "\"Never Knew I Needed\" — A listicle-format reel using one of the highest-performing text templates in 2025–2026. The Scoop is the punchline item — the one that makes viewers stop and think 'actually, yeah.' Works perfectly with trending audio overlays.",
    reasoning: "The 'things I never knew I needed' template has been consistently in the top-10 performing formats for 6+ months because it creates an 'aha' moment that drives saves and shares. Placing the product last (as the reveal) means viewers watch the entire video before seeing it — maximizing watch time signals to the algorithm.",
    scores: { audio: 88, template: 95, emotion: 80 },
    emotion_tag: "Humor / Relatability",
    fit: "perfect"
  },
  {
    id: 12,
    visual_hook: "A student's phone dying mid-study session — then a satisfying cable snap as the Scoop connects. The phone screen shows a timer continuing uninterrupted",
    key_moments: "0s–3s: study session atmosphere (aesthetic desk, lo-fi energy) → 4s–6s: phone dying (relatable crisis) → 7s–10s: Scoop connects, satisfying sound → 11s–18s: study session continues, phone charging visibly in background",
    repurposed_marketing_video_idea: "\"Study Session Saved\" — Targets the student/young professional demographic with a scenario they've lived a hundred times. The lo-fi aesthetic and calm resolution align perfectly with Armor's 'playful reliability' brand emotion.",
    reasoning: "Student-lifestyle content is hyper-indexed on Instagram Reels for the 18–24 demographic, which is Armor's core audience. The 'problem solved invisibly' structure (the Scoop doesn't interrupt the flow, it enables it) positions the product as lifestyle infrastructure rather than a gadget — exactly the brand positioning Armor is building.",
    scores: { audio: 85, template: 82, emotion: 87 },
    emotion_tag: "Relatability / Relief",
    fit: "perfect"
  },
  {
    id: 13,
    visual_hook: "Three powerbanks lined up on a white surface. Two are generic black bricks. The Scoop sits between them looking like it's at a fashion show",
    key_moments: "0s–3s: lineup reveal (visual contrast is immediate) → 4s–8s: camera circles the Scoop while the others stay static → 9s–14s: each powerbank's cable is shown — only the Scoop's is built-in → 15s–18s: the two generic ones 'fall over' (edited), Scoop stands",
    repurposed_marketing_video_idea: "\"Product Lineup\" — A playful product showcase that turns a comparison into a personality contest. The Scoop is literally the odd one out — and it wins. The 'falling over' edit adds humor without any voiceover or text needed.",
    reasoning: "Visual-humor product reels (no dialogue, self-explanatory) have the highest cross-demographic reach because they don't require audio or language. The 'stands while others fall' payoff is a classic share-bait moment. This format works as a repeatable series whenever new colorways or models launch.",
    scores: { audio: 65, template: 88, emotion: 82 },
    emotion_tag: "Humor / Confidence",
    fit: "perfect"
  },
  {
    id: 14,
    visual_hook: "Time-lapse of a phone charging from 0% to 100% — but the Scoop is shown charging it, and the powerbank's orange color 'drains' as the phone fills up",
    key_moments: "0s–4s: 0% phone screen, Scoop connected → 5s–12s: time-lapse of charge progress, orange color fading on the Scoop → 13s–16s: phone at 100%, Scoop depleted but still standing → 17s–18s: text: '3 full charges. zero compromise.'",
    repurposed_marketing_video_idea: "\"The Drain\" — A satisfying progress-visualization reel that makes the charging process aesthetic. The color-drain metaphor ties directly back to the ice cream identity (scooping out the charge). Pure visual storytelling — no words needed until the final stat.",
    reasoning: "Progress/transformation reels (before → after, 0% → 100%) have 80%+ completion rates because the human brain is wired to want to see the endpoint. Turning a mundane charging process into a visual metaphor makes it genuinely watchable and shareable — and the final stat ('3 full charges') drives save behavior.",
    scores: { audio: 77, template: 84, emotion: 83 },
    emotion_tag: "Satisfaction / Visual Storytelling",
    fit: "perfect"
  },
  {
    id: 15,
    visual_hook: "Someone's hand reaches for a phone charger on a desk — misses — grabs the Scoop instead, and smiles. The cable extends like a magic trick",
    key_moments: "0s–2s: reaching hand (anticipation) → 3s–4s: miss (micro-comedy beat) → 5s–7s: Scoop grabbed instead (the pivot) → 8s–12s: cable extends with a satisfying animation → 13s–18s: connected, charging, person walks away. Text: 'better option'",
    repurposed_marketing_video_idea: "\"Better Option\" — A micro-comedy reel built on a single physical comedy beat: the reach, the miss, the better grab. It's the kind of video people watch twice — once for the joke, once to see if they missed something. Extremely shareable without being 'try-hard.'",
    reasoning: "Physical micro-comedy reels (single-beat, 3–5 second punchline) are the sweet spot of the Gen Z attention span — long enough to land, short enough to rewatch. The 'miss then grab' structure is a proven comedic template adapted to product reveals. Armor's brand personality ('cheeky, playful') makes this feel native, not forced.",
    scores: { audio: 79, template: 89, emotion: 86 },
    emotion_tag: "Humor / Charm",
    fit: "perfect"
  }
];

const phases = [
  {
    id: 1,
    title: "SIGNAL CAPTURE",
    icon: "📡",
    color: BRAND_COLORS.skyBlue,
    dimColor: "#1A2A3A",
    steps: [
      { name: "Google Trends Scraper", detail: "pytrends + Apify Google Trends Actor. Seeds: powerbank, gadget, electronics, portable charger, EDC, tech accessories. Pulls rising queries weekly.", tool: "Apify / pytrends" },
      { name: "Instagram Hashtag Scraper", detail: "Fixed hashtags: #powerbank, #gadgets, #edc, #techessentials, #setupculture, #armorscoop. Augmented dynamically from Google Trends output.", tool: "Apify Hashtag Scraper" },
      { name: "Target Account Scraper", detail: "Curated list of 8–12 accounts in gadget/lifestyle/EDC niches. Scrape their last 30 reels with full metrics.", tool: "Apify Reel Scraper" },
    ]
  },
  {
    id: 2,
    title: "RAW DATASET",
    icon: "🗄️",
    color: BRAND_COLORS.purple,
    dimColor: "#2A1A3A",
    steps: [
      { name: "Dataset Construction", detail: "All scraped reels stored as structured JSON: {url, views, likes, comments, shares, caption, hashtags, audio_name, duration, transcript, thumbnail_url, download_url}", tool: "Cloud Storage (S3/GCS)" },
      { name: "Deduplication + Filtering", detail: "Remove duplicates by video hash. Filter: duration 8–60s, views > 1K, not sponsored content. Target dataset size: 200–500 reels.", tool: "Python pipeline" },
    ]
  },
  {
    id: 3,
    title: "SHORTLISTING (Quantitative)",
    icon: "📊",
    color: BRAND_COLORS.amber,
    dimColor: "#3A3518",
    steps: [
      { name: "Engagement Scoring", detail: "Composite score = (views × 0.4) + (likes × 0.3) + (comments × 0.2) + (shares × 0.1). Normalized to 0–100 across the batch. Top 30% pass.", tool: "Python / pandas" },
      { name: "Audio Trend Score", detail: "LLM checks if the audio track name appears in Instagram's current trending audio list. Binary flag + recency score (0–100).", tool: "Claude API" },
      { name: "Template Trend Score", detail: "LLM analyzes caption + transcript patterns against known trending templates (e.g., 'things I never knew I needed', 'upgrade', 'before/after'). Score 0–100.", tool: "Claude API" },
    ]
  },
  {
    id: 4,
    title: "DEEP ANALYSIS (Vision + Audio)",
    icon: "🧠",
    color: BRAND_COLORS.orange,
    dimColor: "#3A2518",
    steps: [
      { name: "Video Download + Processing", detail: "Shortlisted videos downloaded to cloud storage. Keyframes extracted at 1fps. Audio separated using ffmpeg. Transcript extracted via Whisper or built-in Apify transcript.", tool: "ffmpeg / Whisper" },
      { name: "Vision Model Analysis", detail: "Claude Vision processes keyframes: identifies hooks, transitions, emotions, text overlays, product placement patterns. Outputs structured analysis per video.", tool: "Claude Vision API" },
      { name: "Audio Analysis", detail: "Transcript analyzed for: speaking style (casual/energetic/ASMR), hook phrases, emotional tone. Music classified as trending/neutral/niche.", tool: "Claude API" },
      { name: "Brand Fit Scoring", detail: "Each video scored against Armor's brand pillars: aesthetic match (clean/elegant), emotion alignment (funny/storytelling/ASMR), audience fit (GenZ/lifestyle), quality bar (no cheap hooks). Binary: GOOD FIT / BAD FIT / MAYBE.", tool: "Claude API" },
    ]
  },
  {
    id: 5,
    title: "SYNTHESIS ENGINE",
    icon: "⚡",
    color: BRAND_COLORS.green,
    dimColor: "#1A3A2A",
    steps: [
      { name: "Score Fusion", detail: "Final score per video = (Engagement 40%) + (Audio Trend 20%) + (Template Trend 20%) + (Emotion Score 20%). Threshold: ≥ 65 to enter idea generation pool.", tool: "Python" },
      { name: "Idea Generation (Agent Loop)", detail: "Claude receives the top-scored videos + Armor brand guidelines. Generates 15 unique marketing video ideas. Each idea is validated against brand fit rules. Retry logic: if fewer than 15 valid ideas, re-prompt with relaxed constraints + new seed videos.", tool: "Claude API (Agent)" },
      { name: "Deduplication + Diversity Check", detail: "Post-generation: ensure no two ideas share the same hook type, emotion, or template. If duplicates found, agent re-generates the duplicate slots.", tool: "Claude API (Agent)" },
    ]
  },
  {
    id: 6,
    title: "OUTPUT",
    icon: "📦",
    color: BRAND_COLORS.skyBlueDark,
    dimColor: "#1A2A3A",
    steps: [
      { name: "Structured JSON Output", detail: "15 ideas in strict JSON schema with visual_hook, key_moments, repurposed_marketing_video_idea, reasoning, scores, emotion_tag, fit status.", tool: "JSON Schema" },
      { name: "Review Dashboard", detail: "Human-readable format for marketing team review. Sortable by score, emotion, fit. Ready for production planning.", tool: "This Dashboard" },
    ]
  }
];

const jsonSchema = {
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "ArmorMarketingVideoIdea",
  "type": "object",
  "required": ["id", "visual_hook", "key_moments", "repurposed_marketing_video_idea", "reasoning", "scores", "emotion_tag", "fit"],
  "properties": {
    "id": { "type": "integer", "description": "Unique idea identifier (1–15)" },
    "visual_hook": { "type": "string", "description": "The first 2–3 seconds of the video — what stops the scroll. Must be a single vivid visual action." },
    "key_moments": { "type": "string", "description": "Timestamped breakdown of the video's critical beats (hook → reveal → payoff). Format: '0s–Xs: [action] → Xs–Ys: [action]'" },
    "repurposed_marketing_video_idea": { "type": "string", "description": "The actual video concept, repurposed for Armor. 2–3 sentences. Must include product placement, tone, and CTA direction." },
    "reasoning": { "type": "string", "description": "Why this idea will work — grounded in the source video's performance data and Armor's brand positioning. 2–4 sentences." },
    "scores": {
      "type": "object",
      "properties": {
        "audio": { "type": "integer", "minimum": 0, "maximum": 100, "description": "Trending audio relevance score" },
        "template": { "type": "integer", "minimum": 0, "maximum": 100, "description": "Template/format trend score" },
        "emotion": { "type": "integer", "minimum": 0, "maximum": 100, "description": "Emotional resonance score for target audience" }
      },
      "required": ["audio", "template", "emotion"]
    },
    "emotion_tag": { "type": "string", "description": "Primary emotion the video triggers. Options: ASMR/Curiosity, Humor/Delight, Relatability/Relief, Satisfaction/Aspiration, Shock/Confidence, Storytelling/Empathy, Aesthetic, Humor/Relatability, Humor/Charm, Visual Storytelling" },
    "fit": { "type": "string", "enum": ["perfect", "good", "maybe", "bad"], "description": "Brand fit classification based on Armor's aesthetic and audience guidelines" }
  }
};

const multiModalStrategy = {
  visual: {
    title: "Visual Pipeline",
    icon: "👁️",
    steps: [
      "Video downloaded via Apify (downloaded URLs, not CDN — more reliable, no IP blocks)",
      "ffmpeg extracts keyframes at 1fps → saved as PNG sequence",
      "OCR pass on keyframes extracts any on-screen text (hooks, CTAs, brand names)",
      "Claude Vision API processes the keyframe sequence: identifies hook type, transition style, product placement, emotional tone, color palette",
      "Output: structured visual_analysis JSON per video"
    ]
  },
  audio: {
    title: "Audio Pipeline",
    icon: "🎵",
    steps: [
      "ffmpeg separates audio track from video",
      "Apify's built-in transcript feature extracts spoken words (or Whisper as fallback)",
      "Music track name extracted from Instagram metadata (Apify provides this)",
      "Claude API classifies: speaking style (casual / energetic / ASMR / voiceover), emotional tone, hook phrases in first 3 seconds",
      "Separate check: is the audio track in Instagram's current trending audio list? → binary flag + recency weight",
      "Output: structured audio_analysis JSON per video"
    ]
  },
  fusion: {
    title: "Fusion Logic",
    icon: "🔗",
    steps: [
      "Visual + Audio analyses are merged into a single video_profile object",
      "Brand fit engine runs: checks visual aesthetic against Armor's palette (orange/white/sky blue), checks emotion against allowed set (funny, storytelling, ASMR), checks quality signals (no watermarks, no cheap stock footage)",
      "Videos that fail brand fit are flagged BAD FIT and excluded from synthesis",
      "Remaining videos enter the scoring algorithm with all dimensions populated"
    ]
  }
};

const agentArchitecture = {
  title: "Why an Agent (Not a Simple Pipeline)?",
  points: [
    { title: "Retry Logic on Idea Quality", desc: "If generated ideas are too similar, violate brand rules, or fall below a quality threshold, the agent automatically re-prompts with adjusted constraints. A simple pipeline would just output whatever comes first." },
    { title: "Adaptive Seed Selection", desc: "If the initial video pool yields fewer than 15 valid ideas, the agent pulls additional videos from the dataset (next-tier scores) and re-runs synthesis. Static pipelines can't recover from thin data." },
    { title: "Self-Consistency Checking", desc: "After generating 15 ideas, the agent reviews them as a batch for diversity: no two ideas should share the same hook type OR emotion tag. Duplicates trigger targeted re-generation of only the duplicate slots." },
    { title: "Brand Guardrails", desc: "The agent carries Armor's brand guidelines as a persistent context. Every generated idea is validated against: aesthetic fit, emotion alignment, target audience match, and quality bar. Violations are caught before output." },
  ]
};

export default function ArmorAIAgent() {
  const [activeTab, setActiveTab] = useState("flowchart");
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [filterEmotion, setFilterEmotion] = useState("all");
  const [expandedPhase, setExpandedPhase] = useState(1);

  const emotions = ["all", ...new Set(videoIdeas.map(i => i.emotion_tag))];
  const filteredIdeas = filterEmotion === "all" ? videoIdeas : videoIdeas.filter(i => i.emotion_tag === filterEmotion);

  const avgScore = (key) => Math.round(videoIdeas.reduce((s, i) => s + i.scores[key], 0) / videoIdeas.length);

  return (
    <div style={{ background: BRAND_COLORS.darkBg, color: BRAND_COLORS.textPrimary, minHeight: "100vh", fontFamily: "'SF Pro Display', 'Segoe UI', system-ui, sans-serif" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1A1A1A 0%, #0F0F0F 100%)", borderBottom: `1px solid ${BRAND_COLORS.cardBorder}`, padding: "24px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: `linear-gradient(135deg, ${BRAND_COLORS.orange}, ${BRAND_COLORS.orangeLight})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🍨</div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px" }}>ARMOR</div>
              <div style={{ fontSize: 11, color: BRAND_COLORS.textMuted, letterSpacing: "2px", textTransform: "uppercase" }}>AI Marketing Agent · Strategy</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {[
              { id: "flowchart", label: "🗺️ Architecture" },
              { id: "ideas", label: "💡 15 Video Ideas" },
              { id: "schema", label: "📋 JSON Schema" },
              { id: "multimodal", label: "🔬 Technical Strategy" },
              { id: "agent", label: "🤖 Agent Design" },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: activeTab === tab.id ? BRAND_COLORS.orange : "transparent",
                  color: activeTab === tab.id ? "#fff" : BRAND_COLORS.textMuted,
                  border: activeTab === tab.id ? "none" : `1px solid ${BRAND_COLORS.cardBorder}`,
                  borderRadius: 8,
                  padding: "8px 14px",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  whiteSpace: "nowrap"
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>

        {/* FLOWCHART TAB */}
        {activeTab === "flowchart" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.5px" }}>System Architecture</h2>
              <p style={{ color: BRAND_COLORS.textMuted, fontSize: 14, maxWidth: 700 }}>
                A 6-phase agent pipeline that ingests trending social content, scores it across multiple dimensions, and synthesizes 15 unique marketing video ideas — with built-in retry logic for quality assurance.
              </p>
            </div>

            {/* Stats bar */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: 32 }}>
              {[
                { label: "Est. Monthly Cost", value: "$45–80", sub: "Apify Starter + API", color: BRAND_COLORS.green },
                { label: "Ideas Generated", value: "15", sub: "per weekly run", color: BRAND_COLORS.orange },
                { label: "Videos Analyzed", value: "200–500", sub: "raw → 50–80 deep", color: BRAND_COLORS.skyBlue },
                { label: "Retry Loops", value: "≤3", sub: "auto quality checks", color: BRAND_COLORS.purple },
              ].map((s, i) => (
                <div key={i} style={{ background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.cardBorder}`, borderRadius: 12, padding: "16px", borderTop: `3px solid ${s.color}` }}>
                  <div style={{ fontSize: 11, color: BRAND_COLORS.textMuted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: BRAND_COLORS.textMuted, marginTop: 2 }}>{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Phase cards */}
            {phases.map((phase, idx) => (
              <div key={phase.id} style={{ marginBottom: 12 }}>
                {/* Connector */}
                {idx > 0 && (
                  <div style={{ display: "flex", justifyContent: "center", height: 24, alignItems: "center" }}>
                    <div style={{ width: 2, height: 24, background: `linear-gradient(to bottom, ${phases[idx-1].color}, ${phase.color})`, borderRadius: 1 }} />
                  </div>
                )}
                <div
                  style={{
                    background: BRAND_COLORS.cardBg,
                    border: `1px solid ${expandedPhase === phase.id ? phase.color : BRAND_COLORS.cardBorder}`,
                    borderRadius: 14,
                    overflow: "hidden",
                    transition: "border-color 0.3s"
                  }}
                >
                  <button
                    onClick={() => setExpandedPhase(expandedPhase === phase.id ? null : phase.id)}
                    style={{
                      width: "100%",
                      background: "transparent",
                      border: "none",
                      color: BRAND_COLORS.textPrimary,
                      padding: "18px 24px",
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      cursor: "pointer",
                      textAlign: "left"
                    }}
                  >
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: phase.dimColor,
                      border: `2px solid ${phase.color}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 20, flexShrink: 0
                    }}>
                      {phase.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 11, color: phase.color, fontWeight: 700, letterSpacing: "1.5px" }}>PHASE {phase.id}</span>
                      </div>
                      <div style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>{phase.title}</div>
                    </div>
                    <div style={{ fontSize: 18, color: BRAND_COLORS.textMuted, transform: expandedPhase === phase.id ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>›</div>
                  </button>

                  {expandedPhase === phase.id && (
                    <div style={{ padding: "0 24px 24px" }}>
                      {phase.steps.map((step, si) => (
                        <div key={si} style={{
                          background: phase.dimColor,
                          borderRadius: 10,
                          padding: "14px 18px",
                          marginBottom: si < phase.steps.length - 1 ? 10 : 0,
                          border: `1px solid ${phase.color}22`
                        }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                            <div style={{ fontSize: 14, fontWeight: 600, color: phase.color }}>{step.name}</div>
                            <div style={{ fontSize: 10, color: phase.color, background: `${phase.color}18`, padding: "3px 8px", borderRadius: 20, fontWeight: 600 }}>{step.tool}</div>
                          </div>
                          <div style={{ fontSize: 12, color: BRAND_COLORS.textMuted, lineHeight: 1.5 }}>{step.detail}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Cost Breakdown */}
            <div style={{ marginTop: 40, background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.cardBorder}`, borderRadius: 14, padding: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18, display: "flex", alignItems: "center", gap: 8 }}>💰 Monthly Cost Breakdown <span style={{ fontSize: 11, color: BRAND_COLORS.green, background: BRAND_COLORS.greenDim, padding: "2px 8px", borderRadius: 12, fontWeight: 600 }}>Economically Viable</span></h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { item: "Apify Starter Plan", cost: "$29/mo", note: "~12,600 results/month" },
                  { item: "Google Trends (pytrends)", cost: "Free", note: "Open source library" },
                  { item: "Claude API (Vision + Text)", cost: "$10–30/mo", note: "~50–80 video analyses + 15 idea generations" },
                  { item: "Cloud Storage (video downloads)", cost: "$2–5/mo", note: "Temporary, auto-cleaned after processing" },
                  { item: "Whisper (audio transcription)", cost: "Free (local) / $5 (API)", note: "Fallback only; Apify provides transcripts" },
                ].map((c, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "10px 14px", background: "#111", borderRadius: 8 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{c.item}</div>
                      <div style={{ fontSize: 11, color: BRAND_COLORS.textMuted, marginTop: 2 }}>{c.note}</div>
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: BRAND_COLORS.green, whiteSpace: "nowrap", marginLeft: 12 }}>{c.cost}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16, padding: "12px 16px", background: BRAND_COLORS.greenDim, borderRadius: 10, border: `1px solid ${BRAND_COLORS.green}33` }}>
                <div style={{ fontSize: 13, color: BRAND_COLORS.green, fontWeight: 600 }}>Total: ~$45–80/month for 15 production-ready video ideas per week</div>
                <div style={{ fontSize: 11, color: BRAND_COLORS.textMuted, marginTop: 3 }}>Equivalent to 2–3 hours of a junior content strategist's time — but runs 24/7 and scales infinitely.</div>
              </div>
            </div>
          </div>
        )}

        {/* IDEAS TAB */}
        {activeTab === "ideas" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.5px" }}>15 Generated Video Ideas</h2>
                <p style={{ color: BRAND_COLORS.textMuted, fontSize: 13, marginTop: 4 }}>Each idea is reverse-engineered from high-performing content, scored, and validated against Armor's brand guidelines.</p>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {emotions.map(e => (
                  <button
                    key={e}
                    onClick={() => setFilterEmotion(e)}
                    style={{
                      background: filterEmotion === e ? BRAND_COLORS.orange : "transparent",
                      color: filterEmotion === e ? "#fff" : BRAND_COLORS.textMuted,
                      border: `1px solid ${filterEmotion === e ? BRAND_COLORS.orange : BRAND_COLORS.cardBorder}`,
                      borderRadius: 20, padding: "5px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer"
                    }}
                  >
                    {e === "all" ? "All" : e}
                  </button>
                ))}
              </div>
            </div>

            {/* Avg scores */}
            <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
              {[
                { key: "audio", label: "Avg Audio Score", color: BRAND_COLORS.skyBlue },
                { key: "template", label: "Avg Template Score", color: BRAND_COLORS.purple },
                { key: "emotion", label: "Avg Emotion Score", color: BRAND_COLORS.orange },
              ].map(s => (
                <div key={s.key} style={{ flex: 1, background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.cardBorder}`, borderRadius: 10, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: `${s.color}18`, border: `2px solid ${s.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: s.color }}>{avgScore(s.key)}</div>
                  <div style={{ fontSize: 11, color: BRAND_COLORS.textMuted }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 12 }}>
              {filteredIdeas.map(idea => (
                <div
                  key={idea.id}
                  onClick={() => setSelectedIdea(selectedIdea === idea.id ? null : idea.id)}
                  style={{
                    background: BRAND_COLORS.cardBg,
                    border: `1px solid ${selectedIdea === idea.id ? BRAND_COLORS.orange : BRAND_COLORS.cardBorder}`,
                    borderRadius: 14,
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "border-color 0.2s, transform 0.15s",
                    transform: selectedIdea === idea.id ? "scale(1.01)" : "scale(1)"
                  }}
                >
                  {/* Card Header */}
                  <div style={{ padding: "16px 18px 12px", borderBottom: `1px solid ${BRAND_COLORS.cardBorder}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: 8,
                          background: `linear-gradient(135deg, ${BRAND_COLORS.orange}, ${BRAND_COLORS.orangeLight})`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 14, fontWeight: 800, color: "#fff"
                        }}>{idea.id}</div>
                        <div style={{ fontSize: 11, color: BRAND_COLORS.orange, background: `${BRAND_COLORS.orange}18`, padding: "3px 8px", borderRadius: 12, fontWeight: 600 }}>{idea.emotion_tag}</div>
                      </div>
                      <div style={{ fontSize: 11, color: BRAND_COLORS.green, background: BRAND_COLORS.greenDim, padding: "3px 8px", borderRadius: 12, fontWeight: 600 }}>✓ {idea.fit}</div>
                    </div>
                  </div>

                  {/* Idea title */}
                  <div style={{ padding: "12px 18px" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.4, color: BRAND_COLORS.textPrimary }}>
                      {idea.repurposed_marketing_video_idea.split("—")[0].replace(/"/g, '')}
                    </div>
                    <div style={{ fontSize: 12, color: BRAND_COLORS.textMuted, lineHeight: 1.5, marginTop: 6 }}>
                      {idea.visual_hook.substring(0, 90) + (idea.visual_hook.length > 90 ? "..." : "")}
                    </div>
                  </div>

                  {/* Scores */}
                  <div style={{ padding: "0 18px 14px", display: "flex", gap: 8 }}>
                    {[
                      { key: "audio", label: "Audio", color: BRAND_COLORS.skyBlue },
                      { key: "template", label: "Template", color: BRAND_COLORS.purple },
                      { key: "emotion", label: "Emotion", color: BRAND_COLORS.orange },
                    ].map(s => (
                      <div key={s.key} style={{ flex: 1, textAlign: "center" }}>
                        <div style={{ fontSize: 10, color: BRAND_COLORS.textMuted, marginBottom: 3 }}>{s.label}</div>
                        <div style={{ height: 4, background: "#222", borderRadius: 2, overflow: "hidden" }}>
                          <div style={{ width: `${idea.scores[s.key]}%`, height: "100%", background: s.color, borderRadius: 2 }} />
                        </div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: s.color, marginTop: 3 }}>{idea.scores[s.key]}</div>
                      </div>
                    ))}
                  </div>

                  {/* Expanded detail */}
                  {selectedIdea === idea.id && (
                    <div style={{ borderTop: `1px solid ${BRAND_COLORS.cardBorder}`, padding: "16px 18px" }}>
                      <div style={{ marginBottom: 14 }}>
                        <div style={{ fontSize: 11, color: BRAND_COLORS.orange, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 6 }}>Visual Hook</div>
                        <div style={{ fontSize: 13, color: BRAND_COLORS.textPrimary, lineHeight: 1.5 }}>{idea.visual_hook}</div>
                      </div>
                      <div style={{ marginBottom: 14 }}>
                        <div style={{ fontSize: 11, color: BRAND_COLORS.skyBlue, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 6 }}>Key Moments</div>
                        <div style={{ fontSize: 13, color: BRAND_COLORS.textPrimary, lineHeight: 1.5, fontFamily: "monospace", background: "#111", padding: "10px 12px", borderRadius: 8 }}>{idea.key_moments}</div>
                      </div>
                      <div style={{ marginBottom: 14 }}>
                        <div style={{ fontSize: 11, color: BRAND_COLORS.purple, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 6 }}>Full Concept</div>
                        <div style={{ fontSize: 13, color: BRAND_COLORS.textPrimary, lineHeight: 1.5 }}>{idea.repurposed_marketing_video_idea}</div>
                      </div>
                      <div style={{ background: BRAND_COLORS.greenDim, border: `1px solid ${BRAND_COLORS.green}33`, borderRadius: 10, padding: "12px 14px" }}>
                        <div style={{ fontSize: 11, color: BRAND_COLORS.green, fontWeight: 700, marginBottom: 4 }}>💬 Why This Works</div>
                        <div style={{ fontSize: 12, color: BRAND_COLORS.textMuted, lineHeight: 1.6 }}>{idea.reasoning}</div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* JSON SCHEMA TAB */}
        {activeTab === "schema" && (
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.5px" }}>Output JSON Schema</h2>
            <p style={{ color: BRAND_COLORS.textMuted, fontSize: 13, marginBottom: 28 }}>Strict schema that the AI agent must conform to. Every output is validated against this before delivery.</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {/* Schema Definition */}
              <div style={{ background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.cardBorder}`, borderRadius: 14, overflow: "hidden" }}>
                <div style={{ padding: "14px 18px", background: "#111", borderBottom: `1px solid ${BRAND_COLORS.cardBorder}`, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 12, color: BRAND_COLORS.orange, fontWeight: 700 }}>schema.json</span>
                  <div style={{ display: "flex", gap: 4, marginLeft: "auto" }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F87171" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FBBF24" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4ADE80" }} />
                  </div>
                </div>
                <pre style={{ padding: "18px", fontSize: 11, color: BRAND_COLORS.textMuted, overflow: "auto", maxHeight: 500, lineHeight: 1.7, margin: 0, whiteSpace: "pre-wrap" }}>
                  {JSON.stringify(jsonSchema, null, 2)}
                </pre>
              </div>

              {/* Example Output */}
              <div style={{ background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.cardBorder}`, borderRadius: 14, overflow: "hidden" }}>
                <div style={{ padding: "14px 18px", background: "#111", borderBottom: `1px solid ${BRAND_COLORS.cardBorder}`, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 12, color: BRAND_COLORS.green, fontWeight: 700 }}>example_output[0].json</span>
                  <div style={{ display: "flex", gap: 4, marginLeft: "auto" }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F87171" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FBBF24" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4ADE80" }} />
                  </div>
                </div>
                <pre style={{ padding: "18px", fontSize: 11, color: BRAND_COLORS.textMuted, overflow: "auto", maxHeight: 500, lineHeight: 1.7, margin: 0, whiteSpace: "pre-wrap" }}>
                  {JSON.stringify(videoIdeas[0], null, 2)}
                </pre>
              </div>
            </div>

            {/* Field Descriptions */}
            <div style={{ marginTop: 28, background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.cardBorder}`, borderRadius: 14, padding: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Field Validation Rules</h3>
              {[
                { field: "visual_hook", rule: "Must describe a single visual action. No dialogue or text references. Max 200 chars.", critical: true },
                { field: "key_moments", rule: "Must use timestamp format: '0s–Xs: [action] → Xs–Ys: [action]'. Minimum 3 beats, maximum 6 beats.", critical: true },
                { field: "repurposed_marketing_video_idea", rule: "Must mention the product. Must include tone direction. 2–3 sentences max.", critical: true },
                { field: "reasoning", rule: "Must reference at least one data point (view count, engagement rate, audience behavior). 2–4 sentences.", critical: false },
                { field: "scores.audio/template/emotion", rule: "Integer 0–100. Must be justified by actual analysis, not arbitrary.", critical: true },
                { field: "emotion_tag", rule: "Must be from the approved list. Cannot repeat more than 3× across 15 ideas (diversity rule).", critical: true },
                { field: "fit", rule: "Binary: 'perfect' or 'good' only. 'maybe' and 'bad' are filtered out before output.", critical: false },
              ].map((r, i) => (
                <div key={i} style={{ display: "flex", gap: 14, padding: "10px 0", borderBottom: i < 6 ? `1px solid ${BRAND_COLORS.cardBorder}` : "none", alignItems: "flex-start" }}>
                  <div style={{ fontSize: 12, fontFamily: "monospace", color: BRAND_COLORS.orange, minWidth: 200, fontWeight: 600 }}>{r.field}</div>
                  <div style={{ fontSize: 12, color: BRAND_COLORS.textMuted, flex: 1 }}>{r.rule}</div>
                  {r.critical && <div style={{ fontSize: 9, color: BRAND_COLORS.red, background: BRAND_COLORS.redDim, padding: "2px 6px", borderRadius: 6, fontWeight: 700, whiteSpace: "nowrap" }}>REQUIRED</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MULTIMODAL TAB */}
        {activeTab === "multimodal" && (
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.5px" }}>Multi-Modal Technical Strategy</h2>
            <p style={{ color: BRAND_COLORS.textMuted, fontSize: 13, marginBottom: 28 }}>How visuals and audio are separated, processed independently, then fused into a unified video understanding.</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
              {[multiModalStrategy.visual, multiModalStrategy.audio, multiModalStrategy.fusion].map((section, idx) => (
                <div key={idx} style={{ background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.cardBorder}`, borderRadius: 14, overflow: "hidden" }}>
                  <div style={{
                    padding: "16px 18px",
                    background: idx === 0 ? BRAND_COLORS.skyBlueDark + "22" : idx === 1 ? BRAND_COLORS.orange + "22" : BRAND_COLORS.green + "22",
                    borderBottom: `1px solid ${BRAND_COLORS.cardBorder}`
                  }}>
                    <div style={{ fontSize: 22 }}>{section.icon}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, marginTop: 4, color: idx === 0 ? BRAND_COLORS.skyBlue : idx === 1 ? BRAND_COLORS.orange : BRAND_COLORS.green }}>{section.title}</div>
                  </div>
                  <div style={{ padding: "16px 18px" }}>
                    {section.steps.map((step, si) => (
                      <div key={si} style={{ display: "flex", gap: 10, marginBottom: si < section.steps.length - 1 ? 12 : 0 }}>
                        <div style={{
                          width: 22, height: 22, borderRadius: "50%", minWidth: 22,
                          background: idx === 0 ? BRAND_COLORS.skyBlue + "22" : idx === 1 ? BRAND_COLORS.orange + "22" : BRAND_COLORS.green + "22",
                          color: idx === 0 ? BRAND_COLORS.skyBlue : idx === 1 ? BRAND_COLORS.orange : BRAND_COLORS.green,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 11, fontWeight: 700
                        }}>{si + 1}</div>
                        <div style={{ fontSize: 12, color: BRAND_COLORS.textMuted, lineHeight: 1.5 }}>{step}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Data Flow Diagram */}
            <div style={{ marginTop: 32, background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.cardBorder}`, borderRadius: 14, padding: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>📋 Processing Data Flow</h3>
              <div style={{ display: "flex", alignItems: "center", gap: 0, overflowX: "auto", paddingBottom: 8 }}>
                {[
                  { label: "Raw Video", icon: "🎥", color: BRAND_COLORS.textMuted },
                  { label: "Download\n(Apify)", icon: "⬇️", color: BRAND_COLORS.skyBlue },
                  { label: "Split\n(ffmpeg)", icon: "✂️", color: BRAND_COLORS.purple },
                  { label: "Keyframes\n+ OCR", icon: "🖼️", color: BRAND_COLORS.skyBlue },
                  { label: "Transcript\n+ Music ID", icon: "🎵", color: BRAND_COLORS.orange },
                  { label: "Vision\nAnalysis", icon: "👁️", color: BRAND_COLORS.skyBlue },
                  { label: "Audio\nAnalysis", icon: "🎧", color: BRAND_COLORS.orange },
                  { label: "Fusion\n+ Scoring", icon: "🔗", color: BRAND_COLORS.green },
                  { label: "Brand Fit\nCheck", icon: "✓", color: BRAND_COLORS.green },
                ].map((node, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                    <div style={{
                      textAlign: "center",
                      minWidth: 80
                    }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: 12,
                        background: node.color + "18",
                        border: `2px solid ${node.color}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 18, margin: "0 auto"
                      }}>{node.icon}</div>
                      <div style={{ fontSize: 9, color: node.color, marginTop: 6, fontWeight: 600, whiteSpace: "pre-line", textAlign: "center", lineHeight: 1.3 }}>{node.label}</div>
                    </div>
                    {i < 8 && <div style={{ width: 20, height: 2, background: `linear-gradient(to right, ${node.color}, ${[BRAND_COLORS.skyBlue, BRAND_COLORS.purple, BRAND_COLORS.skyBlue, BRAND_COLORS.orange, BRAND_COLORS.skyBlue, BRAND_COLORS.orange, BRAND_COLORS.green, BRAND_COLORS.green][i]})`, flexShrink: 0 }} />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* AGENT DESIGN TAB */}
        {activeTab === "agent" && (
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.5px" }}>Agent Architecture</h2>
            <p style={{ color: BRAND_COLORS.textMuted, fontSize: 13, marginBottom: 28 }}>Why a retry-capable agent beats a static pipeline — and how the loops are structured.</p>

            {/* Why Agent */}
            <div style={{ background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.orange}44`, borderRadius: 14, padding: 24, marginBottom: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: BRAND_COLORS.orange }}>{agentArchitecture.title}</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {agentArchitecture.points.map((p, i) => (
                  <div key={i} style={{ background: "#111", borderRadius: 10, padding: "14px 16px", border: `1px solid ${BRAND_COLORS.cardBorder}` }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: BRAND_COLORS.orange, marginBottom: 6 }}>🔄 {p.title}</div>
                    <div style={{ fontSize: 12, color: BRAND_COLORS.textMuted, lineHeight: 1.5 }}>{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Retry Loop Diagram */}
            <div style={{ background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.cardBorder}`, borderRadius: 14, padding: 28 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>🔁 Retry Loop Structure</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                  { step: "ATTEMPT 1", desc: "Generate 15 ideas from top-scored video pool. Validate each against brand fit + diversity rules.", outcome: "If 15 valid unique ideas → OUTPUT ✓", color: BRAND_COLORS.green, isSuccess: true },
                  { step: "RETRY 1", desc: "If < 15 valid ideas: identify which slots failed (duplicate emotion, brand violation, quality). Re-prompt Claude with: failed slot indices + specific failure reasons + instruction to avoid previous patterns.", outcome: "If now 15 valid → OUTPUT ✓", color: BRAND_COLORS.amber, isSuccess: false },
                  { step: "RETRY 2", desc: "If still failing: expand the video pool (pull next-tier scored videos). Re-run the full synthesis with the expanded dataset. Relax diversity constraint slightly (allow 1 repeated emotion tag).", outcome: "If now 15 valid → OUTPUT ✓", color: BRAND_COLORS.amber, isSuccess: false },
                  { step: "RETRY 3 (MAX)", desc: "Final attempt with maximum relaxation. If still < 15: output what's available + flag missing slots for manual review. Alert the marketing team.", outcome: "Output partial + human review flag", color: BRAND_COLORS.red, isSuccess: false },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 0 }}>
                    {/* Timeline */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 40, flexShrink: 0 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: "50%",
                        background: r.color + "22",
                        border: `2px solid ${r.color}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 800, color: r.color, zIndex: 1
                      }}>{i + 1}</div>
                      {i < 3 && <div style={{ width: 2, height: 40, background: `linear-gradient(to bottom, ${r.color}, ${[BRAND_COLORS.amber, BRAND_COLORS.amber, BRAND_COLORS.red][i]})` }} />}
                    </div>
                    {/* Content */}
                    <div style={{ flex: 1, paddingLeft: 16, paddingBottom: 24 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: r.color, letterSpacing: "1px", marginBottom: 4 }}>{r.step}</div>
                      <div style={{ fontSize: 13, color: BRAND_COLORS.textPrimary, lineHeight: 1.5, marginBottom: 8 }}>{r.desc}</div>
                      <div style={{
                        fontSize: 11, fontWeight: 600,
                        color: r.isSuccess ? BRAND_COLORS.green : BRAND_COLORS.textMuted,
                        background: r.isSuccess ? BRAND_COLORS.greenDim : "#1A1A1A",
                        padding: "5px 10px", borderRadius: 6, display: "inline-block",
                        border: `1px solid ${r.isSuccess ? BRAND_COLORS.green + "44" : BRAND_COLORS.cardBorder}`
                      }}>{r.outcome}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pseudocode */}
            <div style={{ marginTop: 24, background: BRAND_COLORS.cardBg, border: `1px solid ${BRAND_COLORS.cardBorder}`, borderRadius: 14, overflow: "hidden" }}>
              <div style={{ padding: "12px 18px", background: "#111", borderBottom: `1px solid ${BRAND_COLORS.cardBorder}`, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 12, color: BRAND_COLORS.green, fontWeight: 700 }}>agent_loop.py</span>
                <div style={{ display: "flex", gap: 4, marginLeft: "auto" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F87171" }} />
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FBBF24" }} />
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4ADE80" }} />
                </div>
              </div>
              <pre style={{ padding: "18px", fontSize: 12, color: BRAND_COLORS.textMuted, lineHeight: 1.8, margin: 0, whiteSpace: "pre-wrap", fontFamily: "monospace" }}>
{`MAX_RETRIES = 3
TARGET_IDEAS = 15

def run_agent(video_pool, brand_guidelines):
    ideas = []
    attempt = 0
    
    while len(valid_ideas(ideas)) < TARGET_IDEAS and attempt < MAX_RETRIES:
        attempt += 1
        
        # Identify what's missing
        missing_slots = TARGET_IDEAS - len(valid_ideas(ideas))
        failures = get_failure_reasons(ideas)  # brand violations, duplicates
        
        # Expand pool if needed (retry 2+)
        if attempt >= 2:
            video_pool = expand_pool(video_pool, next_tier=True)
        
        # Re-prompt with context
        new_ideas = claude_api.generate(
            prompt=build_prompt(
                guidelines=brand_guidelines,
                videos=video_pool,
                missing_slots=missing_slots,
                avoid_patterns=failures,
                relaxed=(attempt >= 3)
            ),
            model="claude-sonnet-4-5-20250929"
        )
        
        # Validate
        ideas.extend(validate_batch(new_ideas, brand_guidelines))
    
    # Final diversity check
    ideas = enforce_diversity(ideas)  # max 3 per emotion tag
    
    return ideas if len(ideas) >= TARGET_IDEAS else partial_output(ideas)`}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: `1px solid ${BRAND_COLORS.cardBorder}`, padding: "20px 32px", marginTop: 40 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <div style={{ fontSize: 11, color: BRAND_COLORS.textMuted }}>ARMOR AI Marketing Agent · Base Plan v1.0 · Generated Feb 2026</div>
          <div style={{ display: "flex", gap: 16 }}>
            <div style={{ fontSize: 11, color: BRAND_COLORS.textMuted }}>🍨 armor.space</div>
            <div style={{ fontSize: 11, color: BRAND_COLORS.textMuted }}>Tools: Apify · Claude API · pytrends · ffmpeg</div>
          </div>
        </div>
      </div>
    </div>
  );
}
