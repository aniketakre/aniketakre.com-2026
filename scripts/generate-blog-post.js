const fs = require("fs");
const path = require("path");
const axios = require("axios");
const slugify = require("slugify");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { HfInference } = require("@huggingface/inference");

const {
  AI_PROVIDERS,
  DEFAULT_PROVIDER,
  API_CONFIG,
  BLOG_PROMPT_TEMPLATE,
  QUALITY_RULES,
} = require("./ai-config");

// Load topics database
const topics = require("./topics.json").topics;

// Paths
const BLOG_DATA_PATH = path.join(__dirname, "..", "blog_data.json");
const USED_TOPICS_PATH = path.join(__dirname, "used_topics.json");

// Initialize used topics tracker
let usedTopics = [];
if (fs.existsSync(USED_TOPICS_PATH)) {
  usedTopics = JSON.parse(fs.readFileSync(USED_TOPICS_PATH, "utf8"));
}

/**
 * Select next topic to write about
 */
function selectNextTopic() {
  // Filter out already used topics
  const availableTopics = topics.filter((t) => !usedTopics.includes(t.id));

  if (availableTopics.length === 0) {
    console.log("All topics used! Resetting topic pool...");
    usedTopics = [];
    fs.writeFileSync(USED_TOPICS_PATH, JSON.stringify([], null, 2));
    return topics[0];
  }

  // Randomly select from available topics
  const randomIndex = Math.floor(Math.random() * availableTopics.length);
  return availableTopics[randomIndex];
}

/**
 * Generate blog content using AI
 */
async function generateBlogContent(topic) {
  const provider = DEFAULT_PROVIDER;
  const config = API_CONFIG[provider];

  if (!config.apiKey) {
    throw new Error(
      `API key not found for provider: ${provider}. Please set ${provider.toUpperCase()}_API_KEY environment variable.`,
    );
  }

  // Prepare prompt
  const prompt = BLOG_PROMPT_TEMPLATE.replace("{title}", topic.title)
    .replace("{category}", topic.category)
    .replace("{keywords}", topic.keywords.join(", "))
    .replace("{outline}", topic.outline);

  console.log(`Generating blog post using ${provider}...`);

  let response;

  try {
    if (provider === AI_PROVIDERS.GEMINI) {
      response = await generateWithGemini(prompt, config);
    } else if (provider === AI_PROVIDERS.HUGGINGFACE) {
      response = await generateWithHuggingFace(prompt, config);
    } else if (provider === AI_PROVIDERS.GROQ) {
      response = await generateWithGroq(prompt, config);
    }

    // Parse JSON response
    const blogData = parseAIResponse(response);

    // Validate quality
    validateContent(blogData);

    return blogData;
  } catch (error) {
    console.error("Error generating content:", error.message);
    throw error;
  }
}

/**
 * Generate content using Google Gemini
 */
async function generateWithGemini(prompt, config) {
  const genAI = new GoogleGenerativeAI(config.apiKey);
  const model = genAI.getGenerativeModel({ model: config.model });

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

/**
 * Generate content using Hugging Face
 */
async function generateWithHuggingFace(prompt, config) {
  const response = await axios.post(
    `https://api-inference.huggingface.co/models/${config.model}`,
    {
      inputs: prompt,
      parameters: {
        max_new_tokens: config.maxTokens,
        temperature: config.temperature,
        return_full_text: false,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
    },
  );

  // HF returns an array, get the first result
  const result = Array.isArray(response.data)
    ? response.data[0]
    : response.data;
  return (
    result.generated_text || result[0]?.generated_text || JSON.stringify(result)
  );
}

/**
 * Generate content using Groq
 */
async function generateWithGroq(prompt, config) {
  const response = await axios.post(
    config.endpoint,
    {
      model: config.model,
      messages: [{ role: "user", content: prompt }],
      temperature: config.temperature,
      max_tokens: config.maxTokens,
    },
    {
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
    },
  );

  return response.data.choices[0].message.content;
}

/**
 * Parse AI response to extract JSON
 */
function parseAIResponse(response) {
  // Try to find JSON in the response
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Could not find JSON in AI response");
  }

  try {
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    throw new Error("Failed to parse AI response as JSON: " + error.message);
  }
}

/**
 * Validate content quality
 */
function validateContent(blogData) {
  const wordCount = blogData.content.split(/\s+/).length;
  const paragraphCount = blogData.content.split(/\n\n/).length;

  if (wordCount < QUALITY_RULES.minWords) {
    throw new Error(
      `Content too short: ${wordCount} words (minimum: ${QUALITY_RULES.minWords})`,
    );
  }

  if (wordCount > QUALITY_RULES.maxWords) {
    console.warn(
      `Content very long: ${wordCount} words (maximum: ${QUALITY_RULES.maxWords})`,
    );
  }

  if (paragraphCount < QUALITY_RULES.minParagraphs) {
    throw new Error(
      `Not enough paragraphs: ${paragraphCount} (minimum: ${QUALITY_RULES.minParagraphs})`,
    );
  }

  if (!blogData.tags || blogData.tags.length < QUALITY_RULES.minTags) {
    throw new Error(
      `Not enough tags: ${blogData.tags?.length || 0} (minimum: ${QUALITY_RULES.minTags})`,
    );
  }

  console.log(
    `✓ Content validated: ${wordCount} words, ${paragraphCount} paragraphs`,
  );
}

/**
 * Add blog post to blog_data.json
 */
function addBlogPost(topic, blogData) {
  // Load existing blog data
  const blogDataFile = JSON.parse(fs.readFileSync(BLOG_DATA_PATH, "utf8"));

  // Get next ID
  const maxId = Math.max(...blogDataFile.posts.map((p) => p.id), 0);
  const nextId = maxId + 1;

  // Calculate publish date (next week from today)
  const publishDate = new Date();
  publishDate.setDate(publishDate.getDate() + 7);
  const publishDateStr = publishDate.toISOString().split("T")[0];

  // Create slug
  const slug = slugify(blogData.title, { lower: true, strict: true });

  // Create new post
  const newPost = {
    id: nextId,
    title: blogData.title,
    slug: slug,
    category: topic.category,
    excerpt: blogData.excerpt,
    content: blogData.content,
    featuredImage: `assets/images/blog-${nextId}.jpg`, // Will be generated separately
    author: "Aniket Akre",
    date: publishDateStr,
    publishDate: publishDateStr,
    readTime: blogData.readTime,
    tags: blogData.tags,
  };

  // Add to posts array
  blogDataFile.posts.push(newPost);

  // Save updated blog data
  fs.writeFileSync(BLOG_DATA_PATH, JSON.stringify(blogDataFile, null, 2));

  console.log(`✓ Blog post added: "${newPost.title}" (ID: ${nextId})`);
  console.log(`  Publish date: ${publishDateStr}`);
  console.log(`  Category: ${topic.category}`);
  console.log(`  Tags: ${blogData.tags.join(", ")}`);

  return newPost;
}

/**
 * Mark topic as used
 */
function markTopicAsUsed(topicId) {
  usedTopics.push(topicId);
  fs.writeFileSync(USED_TOPICS_PATH, JSON.stringify(usedTopics, null, 2));
}

/**
 * Main function
 */
async function main() {
  try {
    console.log("=== AI Blog Post Generator ===\n");

    // Select topic
    const topic = selectNextTopic();
    console.log(`Selected topic: "${topic.title}"`);
    console.log(`Category: ${topic.category}\n`);

    // Generate content
    const blogData = await generateBlogContent(topic);
    console.log(`\n✓ Content generated successfully!`);

    // Add to blog data
    const newPost = addBlogPost(topic, blogData);

    // Mark topic as used
    markTopicAsUsed(topic.id);

    console.log("\n=== Generation Complete ===");
    console.log(`New blog post will be published on: ${newPost.publishDate}`);
    console.log(`Featured image needed: ${newPost.featuredImage}`);

    return newPost;
  } catch (error) {
    console.error("\n❌ Error:", error.message);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { main, generateBlogContent, selectNextTopic };
