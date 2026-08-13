export interface Project {
  title: string;
  description: string;
  url: string;
}

export interface Publication {
  title: string;
  description: string;
  githubUrl: string;
  paperUrl: string;
}

export const publishedResearch: Publication[] = [
  {
    title: "Decomposing Theory of Mind: How Emotional Processing Mediates ToM Abilities in LLMs",
    description: "Recent work shows activation steering substantially improves language models' Theory of Mind (ToM), yet the mechanisms remain unclear. This research decomposes ToM in LLMs by comparing steered versus baseline models using linear probes trained on 45 cognitive actions. Applied Contrastive Activation Addition (CAA) steering to Gemma-3-4B on 1,000 BigToM scenarios, finding improved belief attribution (32.5% to 46.7% accuracy) is mediated by emotional processing: emotion perception (+2.23), emotion valuing (+2.20), while suppressing analytical processes: questioning (-0.78), convergent thinking (-1.59).",
    githubUrl: "https://github.com/ChuloIva/Cogni_map",
    paperUrl: "https://arxiv.org/abs/2511.15895"
  },
  {
    title: "Digital Shadows of Mental States: Exploring the Behaviour of Large Language Models with Representation Engineering",
    description: "Investigates how representation engineering techniques can model psychological states in LLMs. Fine-tuned Mistral-7B on depression-related datasets, then applied representation engineering to implement intervention vectors based on self-determination theory. Compared intrinsic motivations (personal growth, community feeling) versus extrinsic motivations (wealth, status, appearance) as psychological interventions. Key finding: intrinsic goal interventions showed greater positive trends on the model's reported mood, with community engagement ranking among the highest-performing interventions.",
    githubUrl: "https://github.com/ChuloIva/Representation-engineering---mental-health-experiments",
    paperUrl: "https://dabar.srce.hr/islandora/object/ffzg:13822"
  }
];

export const research: Project[] = [
  {
    title: "HypotheSAEs - Cognitive Pattern Discovery in Depression",
    description: "A specialized neural network framework that automatically discovers interpretable cognitive markers of depression from Reddit text data. Trains Sparse Autoencoders on depression posts vs control subreddits, applies Lasso regression for predictive neuron identification, then uses LLM interpretation for human-readable cognitive pattern hypotheses. Features interactive dashboard and complete reproducible pipeline.",
    url: "https://github.com/ChuloIva/HypotheSAEs-mental-health"
  },
  {
    title: "COT-Steering - Cognitive Pattern Manipulation in Thinking LLMs",
    description: "An adaptation of existing framework for emotional and cognitive contexts. It steers an LLM's thinking output by applying vectors calculated from hidden state activations using the nnsight library. This method manipulates cognitive styles, like depressive rumination, by contrasting them against a healthy thinking baseline. The repository provides a complete pipeline to create, train, and evaluate custom cognitive steering vectors.",
    url: "https://github.com/ChuloIva/COT-steering"
  },
  {
    title: "NNsight Selfie - Model-Agnostic Neural Network Interpretation",
    description: "A model-agnostic implementation of the selfie library using NNsight for neural network interpretation. Extends the original selfie approach to work with any transformer architecture (GPT, BERT, T5, LLaMA) through NNsight's universal interface. Features activation extraction and injection, concept arithmetic, flexible interpretation prompts with placeholders, batch processing, and analysis tools for activation similarity and vector projections. Supports automatic device detection (MPS, CUDA, CPU).",
    url: "https://github.com/ChuloIva/NNsight_Selfie"
  }
];

export const devProjects: Project[] = [
  {
    title: "MyMind - Therapeutic AI Application",
    description: "A full-stack AI-powered therapeutic assistant that analyzes audio therapy sessions in real time. Features transcription with Whisper, speaker separation with Pyannote, GPT-4.1-nano for sentiment analysis, UMAP/t-SNE visualizations, LangChain RAG, and CBT/schema therapy modules. Built with FastAPI, PostgreSQL, and React.",
    url: "https://github.com/ChuloIva/MyMind"
  },
  {
    title: "Bluesky Bot - Political Discourse Simulator",
    description: "An AI-driven social experiment simulating polarized political conversations. Creates opposing personas that debate current events using Google Generative AI, Reddit data, and news APIs. Features dynamic ideological conversations with real-time context adaptation for political research and debate training.",
    url: "https://github.com/ChuloIva/Bluesky_bot"
  },
  {
    title: "LLM Tweet Bot - Automated Twitter Intelligence",
    description: "Automated Twitter bots that leverage trending topics and AI for enhanced engagement. Features Google Trends integration, multi-source information gathering (Reddit, NewsAPI, Wikipedia), and AI-generated contextual content with user approval mechanisms for timely, relevant social media interactions.",
    url: "https://github.com/ChuloIva/LLM-tweet-bot"
  },
  {
    title: "Therapy LLM Agents - Multi-Agent Psychological Analysis",
    description: "CrewAI-powered therapeutic analysis system using specialized AI agents for comprehensive psychological assessment. Features topic segmentation, cognitive dissonance detection, emotional trauma analysis, and actionable treatment planning from therapy transcripts with structured JSON outputs.",
    url: "https://github.com/ChuloIva/Therapy-LLM-Agents"
  },
  {
    title: "ML Revenue Prediction - Time Series Forecasting",
    description: "End-to-end revenue forecasting workflow using Meta's Prophet. Features data cleansing, exploratory analysis, feature engineering, model configuration, and forecast generation with uncertainty intervals. Includes comprehensive evaluation metrics and actionable insights for data-driven planning.",
    url: "https://github.com/ChuloIva/ML_predict_revenue"
  },
  {
    title: "Sentiment Analysis - European Media Dashboard",
    description: "Comprehensive sentiment analysis project featuring European media freedom visualization, Croatian media trust analysis, and Reddit comment sentiment classification. Includes interactive dashboards with Google search trends, device usage analytics, and Supreme Court decision impact analysis with 78.5% negative sentiment detection.",
    url: "https://github.com/ChuloIva/Sentiment-analysis"
  }
];
