const fs = require("fs");
const path = require("path");
const slugify = require("slugify");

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
  const availableTopics = topics.filter((t) => !usedTopics.includes(t.id));

  if (availableTopics.length === 0) {
    console.log("All topics used! Resetting topic pool...");
    usedTopics = [];
    fs.writeFileSync(USED_TOPICS_PATH, JSON.stringify([], null, 2));
    return topics[0];
  }

  const randomIndex = Math.floor(Math.random() * availableTopics.length);
  return availableTopics[randomIndex];
}

/**
 * Generate demo blog content (for testing without AI)
 */
function generateDemoContent(topic) {
  const sections = topic.outline.split(" | ");

  let content = `# ${topic.title}\\n\\n`;
  content += `As a cinematographer with years of experience, I've learned that ${topic.title.toLowerCase()} is one of the most crucial aspects of filmmaking.\\n\\n`;

  sections.forEach((section, index) => {
    content += `## ${section}\\n\\n`;
    content += `This section covers the essential aspects of ${section.toLowerCase()}. `;
    content += `Understanding these principles will significantly improve your cinematography skills. `;
    content += `Let me share some practical insights from my years of experience on set.\\n\\n`;

    content += `**Key Points:**\\n`;
    content += `- Professional approach to ${section.toLowerCase()}\\n`;
    content += `- Practical techniques you can apply immediately\\n`;
    content += `- Common mistakes to avoid\\n`;
    content += `- Real-world examples from film productions\\n\\n`;
  });

  content += `## Conclusion\\n\\n`;
  content += `Mastering ${topic.title.toLowerCase()} takes time and practice, but with these techniques, you'll be well on your way to creating stunning cinematography. `;
  content += `Remember to experiment, learn from your mistakes, and always keep pushing your creative boundaries.\\n\\n`;
  content += `What's your experience with ${topic.title.toLowerCase()}? Share your thoughts in the comments below!`;

  const wordCount = content.split(/\\s+/).length;
  const readTime = Math.ceil(wordCount / 200);

  return {
    title: topic.title,
    excerpt: `Discover professional techniques and insights for ${topic.title.toLowerCase()}. Learn from years of on-set experience.`,
    content: content,
    readTime: `${readTime} min read`,
    tags: topic.tags,
  };
}

/**
 * Add blog post to blog_data.json
 */
function addBlogPost(topic, blogData) {
  const blogDataFile = JSON.parse(fs.readFileSync(BLOG_DATA_PATH, "utf8"));

  const maxId = Math.max(...blogDataFile.posts.map((p) => p.id), 0);
  const nextId = maxId + 1;

  const publishDate = new Date();
  publishDate.setDate(publishDate.getDate() + 7);
  const publishDateStr = publishDate.toISOString().split("T")[0];

  const slug = slugify(blogData.title, { lower: true, strict: true });

  const newPost = {
    id: nextId,
    title: blogData.title,
    slug: slug,
    category: topic.category,
    excerpt: blogData.excerpt,
    content: blogData.content,
    featuredImage: `assets/images/blog-${nextId}.jpg`,
    author: "Aniket Akre",
    date: publishDateStr,
    publishDate: publishDateStr,
    readTime: blogData.readTime,
    tags: blogData.tags,
  };

  blogDataFile.posts.push(newPost);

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
    console.log("=== DEMO Blog Post Generator ===");
    console.log(
      "(Using demo content - replace with AI when API is configured)\\n",
    );

    const topic = selectNextTopic();
    console.log(`Selected topic: "${topic.title}"`);
    console.log(`Category: ${topic.category}\\n`);

    console.log("Generating demo content...");
    const blogData = generateDemoContent(topic);
    console.log(`\\n✓ Content generated successfully!`);

    const newPost = addBlogPost(topic, blogData);

    markTopicAsUsed(topic.id);

    console.log("\\n=== Generation Complete ===");
    console.log(`New blog post will be published on: ${newPost.publishDate}`);
    console.log(`\\nTo use AI generation:`);
    console.log(`1. Set GEMINI_API_KEY or HF_API_KEY environment variable`);
    console.log(`2. Run: npm run generate-blog`);

    return newPost;
  } catch (error) {
    console.error("\\n❌ Error:", error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };
