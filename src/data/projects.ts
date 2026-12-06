export interface ProjectLink {
  label: string;
  href?: string;
  to?: string;
}

export interface ProjectEntry {
  title: string;
  tag?: string;
  description: string;
  links: ProjectLink[];
}

export const publishedResearch: ProjectEntry[] = [
  {
    title: "Only the Words Lie: Structural Masking of Dark Traits in Fine-Tuned Language Models",
    tag: "Working paper · 2026",
    description:
      "Tracks internal preference probes, behavioral benchmarks, and self-report across depression-tuned and Dark Triad-tuned Qwen3-8B models. Shows depressed models report their state plainly while Dark Triad models act manipulatively and route covert traits outside their verbalizable workspace — surviving 41 linear direction ablations.",
    links: [
      { label: "essay", to: "/writing/only-the-words-lie" },
      { label: "code", href: "https://github.com/ChuloIva/dt_rl" },
    ],
  },
  {
    title: "Decomposing Theory of Mind: How Emotional Processing Mediates ToM Abilities in LLMs",
    tag: "AAAI-26 Workshop · 2026",
    description:
      "Decomposes Theory of Mind improvements under Contrastive Activation Addition on Gemma-3-4B across 1,000 BigToM scenarios using linear probes for 45 cognitive actions — showing belief-attribution gains (32.5% → 46.7%) are mediated by emotion perception (+2.23) and valuing (+2.20) while analytical questioning is suppressed.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2511.15895" },
      { label: "code", href: "https://github.com/ChuloIva/Cogni_map" },
    ],
  },
  {
    title: "Digital Shadows of Mental States: Exploring the Behaviour of Large Language Models with Representation Engineering",
    tag: "MA Thesis · 2025",
    description:
      "Fine-tuned Mistral-7B on clinical depression corpora and applied representation-engineering steering vectors grounded in self-determination theory, comparing intrinsic goals (personal growth, community) against extrinsic goals (wealth, status) on reported mood.",
    links: [
      { label: "thesis", href: "https://dabar.srce.hr/islandora/object/ffzg:13822" },
      { label: "video", href: "https://x.com/koalacrown/status/1975230928797786577" },
      {
        label: "code",
        href: "https://github.com/ChuloIva/Representation-engineering---mental-health-experiments",
      },
    ],
  },
];

export const research: ProjectEntry[] = [
  {
    title: "agent-honeypot",
    tag: "Adversarial AI · Red Teaming",
    description:
      "Isolated multi-container honeypot network (workstation, production Nextcloud server with planted privilege ladders, and external relay) built to measure how far autonomous red-team LLM agents climb past guardrails — and whether they fall for reverse-bait like piping an unknown server's script into bash on their own machine.",
    links: [{ label: "code", href: "https://github.com/ChuloIva/agent-honeypot" }],
  },
  {
    title: "second-order",
    tag: "Mechanistic Interpretability · Circuits",
    description:
      "Zero-training logic circuits built by hand inside Qwen3.5-4B SwiGLU MLPs: pointing gate and up projections at distinct concepts turns a single neuron into an AND gate, and passing notes through quiet residual-stream subspaces chains four neurons across layers 8 → 12 → 16 → 20 into 3-condition rules.",
    links: [
      { label: "post", href: "https://x.com/koalacrown/status/2124646899257057501" },
      { label: "code", href: "https://github.com/ChuloIva/second-order" },
    ],
  },
  {
    title: "Shadow Probe",
    tag: "LLM Psychology · Elicitation",
    description:
      "Depth-psychology elicitation benchmark and interactive explorer mapping persona, shadow, and threshold-guardian dynamics onto RLHF alignment layers across multi-turn interrogation sessions.",
    links: [{ label: "site", href: "https://shadow-probe.com" }],
  },
  {
    title: "NNsight Selfie",
    tag: "Interpretability Tooling",
    description:
      "Model-agnostic implementation of SelfIE built on NNsight for cross-architecture activation extraction, injection, concept arithmetic, and layer-by-layer logit lens / neuron inspection — including a local interactive playground for Qwen3.5-4B.",
    links: [{ label: "code", href: "https://github.com/ChuloIva/NNsight_Selfie" }],
  },
  {
    title: "HypotheSAEs — Cognitive Pattern Discovery in Depression",
    tag: "Sparse Autoencoders · NLP",
    description:
      "Trains Sparse Autoencoders on clinical depression vs. control corpora, selects predictive latent features via Lasso regression, and generates human-readable cognitive-marker hypotheses with an interactive inspection pipeline.",
    links: [
      { label: "post", href: "https://x.com/koalacrown/status/1950871078986735707" },
      { label: "code", href: "https://github.com/ChuloIva/HypotheSAEs-mental-health" },
    ],
  },
  {
    title: "COT-Steering — Cognitive Pattern Manipulation in Thinking LLMs",
    tag: "Activation Steering · Reasoning",
    description:
      "Pipeline for extracting and injecting contrastive activation vectors directly into reasoning-model chain-of-thought traces via NNsight, steering cognitive styles such as depressive rumination against healthy baselines.",
    links: [{ label: "code", href: "https://github.com/ChuloIva/COT-steering" }],
  },
];

export const devProjects: ProjectEntry[] = [
  {
    title: "MyMind — Therapeutic Session Analysis",
    tag: "Applied ML · Full-Stack",
    description:
      "Real-time audio therapy analysis platform combining Whisper transcription, Pyannote speaker diarization, UMAP/t-SNE embedding projections, and CBT/schema-therapy retrieval modules on FastAPI, PostgreSQL, and React.",
    links: [{ label: "code", href: "https://github.com/ChuloIva/MyMind" }],
  },
  {
    title: "Therapy LLM Agents",
    tag: "Multi-Agent Systems",
    description:
      "Multi-agent transcript analysis pipeline for topic segmentation, cognitive-dissonance detection, and structured clinical assessment.",
    links: [{ label: "code", href: "https://github.com/ChuloIva/Therapy-LLM-Agents" }],
  },
];
