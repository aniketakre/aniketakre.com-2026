# Quick Start Guide - AI Blog Automation

## 🚀 Get Started in 3 Steps

### Step 1: Get a Free API Key (2 minutes)

**Recommended: Google Gemini (Easiest)**

1. Visit: https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key

**Alternative: Hugging Face (Unlimited)**

1. Visit: https://huggingface.co/settings/tokens
2. Click "New token"
3. Copy the token

---

### Step 2: Configure GitHub (5 minutes)

1. **Push your code to GitHub** (if not already there)

2. **Add API Key as Secret:**
   - Go to your repo → **Settings** → **Secrets and variables** → **Actions**
   - Click **New repository secret**
   - Name: `GEMINI_API_KEY` (or `HF_API_KEY` for Hugging Face)
   - Value: Paste your API key
   - Click **Add secret**

3. **Enable GitHub Actions:**
   - Go to **Actions** tab
   - Click "I understand my workflows, go ahead and enable them"

---

### Step 3: Test It! (2 minutes)

**Option A: Manual Trigger (Recommended for first test)**

1. Go to **Actions** tab
2. Click "Auto-Generate Blog Posts"
3. Click "Run workflow" → "Run workflow"
4. Wait ~2 minutes
5. Check `blog_data.json` for new post!

**Option B: Test Locally**

```powershell
# Windows PowerShell
$env:GEMINI_API_KEY="your-api-key-here"
npm run generate-blog
```

---

## ✅ What Happens Next

### Automatic Schedule

- **Every Monday at 9 AM UTC** → New blog post
- **Every Thursday at 9 AM UTC** → New blog post

### Each Run:

1. ✅ Selects random topic from 50 options
2. ✅ Generates 1500-2500 word blog post
3. ✅ Creates featured image
4. ✅ Adds to `blog_data.json`
5. ✅ Commits to GitHub
6. ✅ Post appears on website 7 days later

---

## 📊 Expected Results

**First Generation:**

- New entry in `blog_data.json`
- Featured image in `assets/images/`
- Publish date set to 7 days from now
- Professional, SEO-optimized content

**After 1 Month:**

- 8 new blog posts automatically generated
- Consistent publishing schedule
- Zero manual work

**After 1 Year:**

- 104 high-quality blog posts
- Comprehensive cinematography library
- All 50 topics covered (twice!)

---

## 🔧 Customization

### Change Schedule

Edit `.github/workflows/auto-blog.yml`:

```yaml
schedule:
  - cron: "0 9 * * 1" # Monday 9 AM
  - cron: "0 9 * * 4" # Thursday 9 AM
```

**Common schedules:**

- Daily: `0 9 * * *`
- Weekly (Monday): `0 9 * * 1`
- Bi-weekly: `0 9 1,15 * *`

### Add Topics

Edit `scripts/topics.json` - add more topic objects.

### Change AI Provider

Add `AI_PROVIDER` secret with value:

- `gemini` (default)
- `huggingface`
- `groq`

---

## 🐛 Troubleshooting

### "API key not found"

→ Check GitHub Secrets are set correctly

### "Workflow not running"

→ Ensure GitHub Actions are enabled

### "Post not appearing on website"

→ Check `publishDate` - posts appear 7 days after generation

### "Image generation failed"

→ This is OK! Workflow continues without image

---

## 💰 Cost

**Everything is 100% FREE:**

- ✅ Gemini API: Free tier (1500 req/day)
- ✅ Hugging Face: Unlimited free
- ✅ Pollinations.ai: Free images
- ✅ GitHub Actions: Free (2000 min/month)

**Total: $0/month forever!**

---

## 📚 Full Documentation

See `AI_BLOG_AUTOMATION.md` for complete details.

---

## 🎉 You're Done!

Your blog will now automatically generate and publish professional content every week with zero manual work!
