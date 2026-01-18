// AI Configuration for Blog Generation
// Supports multiple free AI providers

const AI_PROVIDERS = {
  GEMINI: "gemini",
  HUGGINGFACE: "huggingface",
  GROQ: "groq",
};

// Default provider (can be changed via environment variable)
const DEFAULT_PROVIDER = process.env.AI_PROVIDER || AI_PROVIDERS.GEMINI;

// API Configuration
const API_CONFIG = {
  [AI_PROVIDERS.GEMINI]: {
    apiKey: process.env.GEMINI_API_KEY,
    model: "gemini-1.5-flash",
    maxTokens: 8000,
    temperature: 0.7,
  },
  [AI_PROVIDERS.HUGGINGFACE]: {
    apiKey: process.env.HF_API_KEY,
    model: "meta-llama/Llama-3.2-3B-Instruct",
    maxTokens: 4000,
    temperature: 0.7,
  },
  [AI_PROVIDERS.GROQ]: {
    apiKey: process.env.GROQ_API_KEY,
    endpoint: "https://api.groq.com/openai/v1/chat/completions",
    model: "mixtral-8x7b-32768",
    maxTokens: 8000,
    temperature: 0.7,
  },
};

// Blog generation prompt template
const BLOG_PROMPT_TEMPLATE = `You are an expert cinematographer and filmmaker with years of experience. Write a comprehensive, engaging blog post about the following topic.

TOPIC: {title}
CATEGORY: {category}
KEYWORDS: {keywords}
TARGET AUDIENCE: Aspiring and professional cinematographers, filmmakers, and video creators

REQUIREMENTS:
1. Write 1500-2500 words of high-quality, informative content
2. Use a professional yet conversational tone
3. Include practical examples and real-world applications
4. Structure with clear headings and subheadings
5. Add actionable tips and techniques
6. Reference famous films or cinematographers where relevant
7. Make it SEO-friendly with natural keyword integration
8. End with a compelling conclusion and call-to-action

OUTLINE TO FOLLOW:
{outline}

FORMAT YOUR RESPONSE AS JSON:
{
  "title": "Engaging blog post title (50-60 characters)",
  "excerpt": "Compelling excerpt that hooks readers (120-160 characters)",
  "content": "Full blog post content with \\n for line breaks and \\n\\n for paragraphs. Use **bold** for emphasis.",
  "readTime": "X min read",
  "tags": ["tag1", "tag2", "tag3"]
}

Write the blog post now:`;

// Image generation prompt template
const IMAGE_PROMPT_TEMPLATE = `Cinematic photography style image for a blog post about {title}. Professional cinematography equipment, film set atmosphere, dramatic lighting, high-end production quality, 16:9 aspect ratio, photorealistic, detailed, sharp focus`;

// Content quality validation rules
const QUALITY_RULES = {
  minWords: 1500,
  maxWords: 3000,
  minParagraphs: 8,
  requiredSections: ["introduction", "practical examples", "conclusion"],
  minTags: 3,
  maxTags: 5,
};

module.exports = {
  AI_PROVIDERS,
  DEFAULT_PROVIDER,
  API_CONFIG,
  BLOG_PROMPT_TEMPLATE,
  IMAGE_PROMPT_TEMPLATE,
  QUALITY_RULES,
};
