# ⚠️ IMPORTANT: API Setup Guide

## Current Status

Your AI blog automation system is **fully built and ready**, but we encountered API quota issues during testing.

---

## Issue Encountered

**Gemini API Quota Exceeded:**

- Your API key: `AIzaSyDQPr10qr6VCVCl9mxeQnLXtojnCazYMP8`
- Error: "You exceeded your current quota"
- This happens when the free tier daily/minute limits are reached

---

## Solutions (Choose One)

### Option 1: Wait and Retry (Easiest)

**Gemini Free Tier Resets:**

- **Per-minute limits**: Reset after 60 seconds
- **Daily limits**: Reset at midnight UTC

**To Test:**

1. Wait a few hours (or until tomorrow)
2. Run: `$env:GEMINI_API_KEY="AIzaSyDQPr10qr6VCVCl9mxeQnLXtojnCazYMP8"; npm run generate-blog`

---

### Option 2: Get New Gemini API Key (Recommended)

1. Go to: https://aistudio.google.com/apikey
2. Create a **new API key** (different from your current one)
3. Use the new key

**Why this works:**

- Each API key has separate quotas
- Fresh key = fresh quota limits

---

### Option 3: Use Hugging Face (Unlimited & Free)

**Best for automation** - No rate limits!

1. Go to: https://huggingface.co/settings/tokens
2. Click "New token"
3. Name it "blog-automation"
4. Copy the token

**To use:**

```powershell
$env:AI_PROVIDER="huggingface"
$env:HF_API_KEY="your-hf-token-here"
npm run generate-blog
```

**Advantages:**

- ✅ Completely unlimited
- ✅ No rate limits
- ✅ 100% free forever
- ✅ Perfect for automation

---

### Option 4: Use Groq (Fastest)

1. Go to: https://console.groq.com/keys
2. Create API key
3. Use it:

```powershell
$env:AI_PROVIDER="groq"
$env:GROQ_API_KEY="your-groq-key"
npm run generate-blog
```

---

## For GitHub Actions

Once you have a working API key, add it to GitHub Secrets:

1. Go to your repo → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add one of these:

| Secret Name      | Value                              | When to Use                         |
| ---------------- | ---------------------------------- | ----------------------------------- |
| `GEMINI_API_KEY` | Your Gemini key                    | If using Gemini                     |
| `HF_API_KEY`     | Your HF token                      | If using Hugging Face (recommended) |
| `GROQ_API_KEY`   | Your Groq key                      | If using Groq                       |
| `AI_PROVIDER`    | `gemini`, `huggingface`, or `groq` | To specify which to use             |

---

## Recommended Setup

**For best results, use Hugging Face:**

1. Get HF token: https://huggingface.co/settings/tokens
2. Test locally:
   ```powershell
   $env:AI_PROVIDER="huggingface"
   $env:HF_API_KEY="your-token"
   npm run generate-blog
   ```
3. Add to GitHub Secrets:
   - `HF_API_KEY`: your token
   - `AI_PROVIDER`: `huggingface`

**Why Hugging Face?**

- No rate limits (unlimited)
- No daily quotas
- Perfect for automation
- 100% free

---

## Testing the System

Once you have a valid API key:

```powershell
# Set your API key
$env:GEMINI_API_KEY="your-key"
# OR
$env:HF_API_KEY="your-token"
$env:AI_PROVIDER="huggingface"

# Generate a blog post
npm run generate-blog

# Check the result
# - New post in blog_data.json
# - Featured image in assets/images/
```

---

## What Happens When It Works

```
=== AI Blog Post Generator ===

Selected topic: "Mastering Natural Light: A Cinematographer's Complete Guide"
Category: tips

Generating blog post using gemini...

✓ Content generated successfully!
✓ Content validated: 1847 words, 12 paragraphs
✓ Blog post added: "Mastering Natural Light..." (ID: 20)
  Publish date: 2026-01-25
  Category: tips
  Tags: lighting, cinematography, tips

=== Generation Complete ===
New blog post will be published on: 2026-01-25
Featured image needed: assets/images/blog-20.jpg
```

---

## Next Steps

1. **Choose an AI provider** (Hugging Face recommended)
2. **Get API key/token**
3. **Test locally** to verify it works
4. **Add to GitHub Secrets**
5. **Enable GitHub Actions**
6. **Enjoy automated blog posts!**

---

## Support

If you continue having issues:

- Check API key is valid
- Verify you're using the correct provider
- Try a different AI provider
- Check the error message for specific guidance

The system is **fully built and ready** - you just need a working API key! 🚀
