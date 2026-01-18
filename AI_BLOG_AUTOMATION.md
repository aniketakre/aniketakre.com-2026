# AI-Powered Blog Automation System

## 🎉 Complete Automation Achieved!

Your blog now has **fully automated AI-powered content generation** that creates and publishes 2 high-quality blog posts every week with **zero manual work**.

---

## How It Works

### 🤖 AI Content Generation

The system uses **free AI APIs** to generate long-form (1500-2500 words), meaningful blog posts:

1. **Topic Selection**: Automatically selects from 50+ pre-defined cinematography topics
2. **AI Generation**: Uses Gemini/Hugging Face/Groq to write professional content
3. **Quality Validation**: Ensures minimum word count, proper structure, and SEO optimization
4. **Image Generation**: Creates featured images using free AI (Pollinations.ai)
5. **Auto-Publishing**: Adds post to `blog_data.json` with future publish date

### 📅 Automated Schedule

**GitHub Actions runs twice weekly:**

- **Monday at 9:00 AM UTC** → New blog post generated
- **Thursday at 9:00 AM UTC** → New blog post generated

**Result:** 2 posts/week = **104 posts per year** automatically!

### 🎯 Topic Rotation

The system maintains a database of 50 cinematography topics across all categories:

- Cinematography tips & techniques
- Gear reviews & comparisons
- Project breakdowns
- Industry insights
- Direction techniques
- Editing workflows
- AI in filmmaking

Topics are randomly selected and never repeated until all 50 are used.

---

## Setup Instructions

### 1. Install Dependencies

```bash
cd "c:\Users\aniket\Documents\My Projects\aniketakre.com\jan2026"
npm install
```

This installs:

- `@google/generative-ai` - Gemini API client
- `@huggingface/inference` - Hugging Face API client
- `axios` - HTTP requests
- `sharp` - Image processing
- `slugify` - URL-friendly slugs

### 2. Get Free API Keys

#### Option A: Google Gemini (Recommended)

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy your API key

**Free Tier:**

- 15 requests per minute
- 1,500 requests per day
- More than enough for 2 posts/week!

#### Option B: Hugging Face (Unlimited)

1. Go to [Hugging Face](https://huggingface.co/settings/tokens)
2. Create a new token
3. Copy your token

**Free Tier:**

- Completely unlimited
- No rate limits
- 100% free forever

#### Option C: Groq (Fastest)

1. Go to [Groq Console](https://console.groq.com/keys)
2. Create API key
3. Copy your key

**Free Tier:**

- Very fast inference
- Generous limits
- Free tier available

### 3. Configure GitHub Secrets

1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add the following secrets:

| Secret Name      | Value                              | Required                        |
| ---------------- | ---------------------------------- | ------------------------------- |
| `GEMINI_API_KEY` | Your Gemini API key                | If using Gemini                 |
| `HF_API_KEY`     | Your Hugging Face token            | If using HF                     |
| `GROQ_API_KEY`   | Your Groq API key                  | If using Groq                   |
| `AI_PROVIDER`    | `gemini`, `huggingface`, or `groq` | Optional (defaults to `gemini`) |

### 4. Enable GitHub Actions

1. Go to your repository's **Actions** tab
2. Enable workflows if prompted
3. The workflow will run automatically on schedule

---

## Manual Testing

### Test Blog Generation Locally

```bash
# Set your API key (Windows PowerShell)
$env:GEMINI_API_KEY="your-api-key-here"

# Generate a blog post
npm run generate-blog
```

This will:

- Select a random topic
- Generate content using AI
- Validate quality
- Add to `blog_data.json`
- Set publish date for next week

### Test Image Generation

```bash
npm run generate-image
```

This generates a featured image for the latest blog post.

### Manual Workflow Trigger

1. Go to **Actions** tab in GitHub
2. Select "Auto-Generate Blog Posts"
3. Click "Run workflow"
4. Choose branch and click "Run workflow"

---

## File Structure

```
jan2026/
├── scripts/
│   ├── ai-config.js           # AI provider configuration
│   ├── topics.json             # 50 blog topic ideas
│   ├── generate-blog-post.js   # Main generation script
│   ├── generate-image.js       # Image generation script
│   └── used_topics.json        # Tracks used topics
├── .github/
│   └── workflows/
│       └── auto-blog.yml       # GitHub Actions workflow
├── blog_data.json              # Your blog posts
└── package.json                # Dependencies
```

---

## Customization

### Change Posting Schedule

Edit `.github/workflows/auto-blog.yml`:

```yaml
schedule:
  - cron: "0 9 * * 1" # Monday at 9 AM
  - cron: "0 9 * * 4" # Thursday at 9 AM
```

**Cron format:** `minute hour day month weekday`

Examples:

- Daily at 10 AM: `0 10 * * *`
- Every Monday: `0 9 * * 1`
- 1st of every month: `0 9 1 * *`

### Add More Topics

Edit `scripts/topics.json`:

```json
{
  "id": 51,
  "title": "Your New Topic Title",
  "category": "tips",
  "keywords": ["keyword1", "keyword2"],
  "tags": ["tag1", "tag2"],
  "outline": "Section 1 | Section 2 | Section 3"
}
```

### Customize AI Prompts

Edit `scripts/ai-config.js`:

```javascript
const BLOG_PROMPT_TEMPLATE = `Your custom prompt here...`;
```

### Change AI Provider

Set `AI_PROVIDER` secret in GitHub to:

- `gemini` (default)
- `huggingface` (unlimited)
- `groq` (fastest)

---

## Monitoring

### Check Workflow Status

1. Go to **Actions** tab
2. View recent workflow runs
3. Click on a run to see logs

### View Generated Posts

Check `blog_data.json` for new posts. They'll have:

- Future `publishDate` (7 days from generation)
- Auto-generated title, excerpt, content
- SEO-optimized tags
- Featured image path

### Troubleshooting

**Posts not appearing?**

- Check `publishDate` is in the past
- Clear browser cache
- Verify JSON is valid

**Workflow failing?**

- Check API key is set correctly in GitHub Secrets
- Verify API key is valid and has quota
- Check workflow logs for errors

**Image generation failing?**

- This is non-critical (workflow continues)
- Pollinations.ai requires no API key
- Check network connectivity

---

## Cost Analysis

| Service             | Usage         | Cost         |
| ------------------- | ------------- | ------------ |
| **Gemini API**      | 2 posts/week  | **$0/month** |
| **Hugging Face**    | 2 posts/week  | **$0/month** |
| **Pollinations.ai** | 2 images/week | **$0/month** |
| **GitHub Actions**  | ~40 min/month | **$0/month** |
| **Total**           | -             | **$0/month** |

✅ **100% FREE FOREVER!**

---

## What Happens Next

### Week 1 (Now)

- System is ready to generate posts
- First automated run: Next Monday/Thursday
- Posts will publish 7 days after generation

### Week 2

- 2 new AI-generated posts appear
- Topics automatically selected
- Images generated
- Everything committed to GitHub

### Ongoing

- 2 posts every week automatically
- 104 posts per year
- Zero manual work
- Consistent content schedule

---

## Advanced Features (Optional)

### Add Human Review Step

Modify workflow to create a Pull Request instead of direct commit:

```yaml
- name: Create Pull Request
  uses: peter-evans/create-pull-request@v5
  with:
    commit-message: "🤖 New blog post"
    title: "New AI-Generated Blog Post"
    body: "Review and merge to publish"
```

### Auto-Post to Social Media

Add steps to workflow:

- Post to LinkedIn API
- Tweet summary
- Send newsletter

### Analytics Integration

Track which AI-generated posts perform best and adjust topic selection.

---

## Summary

**What's Automated:**
✅ Topic selection (50 topics, auto-rotating)  
✅ Content generation (1500-2500 words)  
✅ Quality validation  
✅ Featured image creation  
✅ SEO optimization  
✅ Publishing schedule  
✅ Git commits

**What You Do:**

- Nothing! It's 100% automated
- (Optional) Review posts before they publish
- (Optional) Add more topics to the database

**Time Investment:**

- Setup: 15 minutes (one time)
- Ongoing: 0 minutes/week

🎉 **Your blog is now a fully automated content machine!**
