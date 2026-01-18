const fs = require("fs");
const path = require("path");
const axios = require("axios");
const sharp = require("sharp");

const { IMAGE_PROMPT_TEMPLATE } = require("./ai-config");

// Image generation services (all free)
const IMAGE_SERVICES = {
  POLLINATIONS: "pollinations",
  HUGGINGFACE: "huggingface",
};

const DEFAULT_IMAGE_SERVICE = IMAGE_SERVICES.POLLINATIONS;

/**
 * Generate image using Pollinations.ai (completely free, no API key needed)
 */
async function generateWithPollinations(prompt) {
  // Pollinations.ai provides a simple URL-based API
  const encodedPrompt = encodeURIComponent(prompt);
  const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1200&height=630&nologo=true`;

  console.log("Generating image with Pollinations.ai...");

  // Download the image
  const response = await axios.get(imageUrl, { responseType: "arraybuffer" });
  return Buffer.from(response.data);
}

/**
 * Generate image using Hugging Face Stable Diffusion
 */
async function generateWithHuggingFace(prompt) {
  const apiKey = process.env.HF_API_KEY;
  if (!apiKey) {
    throw new Error("HF_API_KEY not found in environment variables");
  }

  console.log("Generating image with Hugging Face...");

  const response = await axios.post(
    "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
    { inputs: prompt },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      responseType: "arraybuffer",
    },
  );

  return Buffer.from(response.data);
}

/**
 * Generate featured image for blog post
 */
async function generateFeaturedImage(blogPost, outputPath) {
  try {
    // Create prompt from blog title
    const prompt = IMAGE_PROMPT_TEMPLATE.replace("{title}", blogPost.title);

    console.log(`\nGenerating featured image for: "${blogPost.title}"`);
    console.log(`Prompt: ${prompt}\n`);

    // Generate image
    let imageBuffer;
    const service = DEFAULT_IMAGE_SERVICE;

    if (service === IMAGE_SERVICES.POLLINATIONS) {
      imageBuffer = await generateWithPollinations(prompt);
    } else if (service === IMAGE_SERVICES.HUGGINGFACE) {
      imageBuffer = await generateWithHuggingFace(prompt);
    }

    // Ensure output directory exists
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Process and save image (resize to 1200x630, optimize)
    await sharp(imageBuffer)
      .resize(1200, 630, {
        fit: "cover",
        position: "center",
      })
      .jpeg({ quality: 85 })
      .toFile(outputPath);

    console.log(`✓ Image saved: ${outputPath}`);

    return outputPath;
  } catch (error) {
    console.error("Error generating image:", error.message);
    console.log("Continuing without featured image...");
    return null;
  }
}

/**
 * Generate image for the latest blog post
 */
async function generateForLatestPost() {
  try {
    // Load blog data
    const blogDataPath = path.join(__dirname, "..", "blog_data.json");
    const blogData = JSON.parse(fs.readFileSync(blogDataPath, "utf8"));

    // Get latest post
    const latestPost = blogData.posts[blogData.posts.length - 1];

    if (!latestPost) {
      console.error("No blog posts found");
      return;
    }

    // Generate image
    const outputPath = path.join(__dirname, "..", latestPost.featuredImage);
    await generateFeaturedImage(latestPost, outputPath);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  generateForLatestPost();
}

module.exports = { generateFeaturedImage, generateForLatestPost };
