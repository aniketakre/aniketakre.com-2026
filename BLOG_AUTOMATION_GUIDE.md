# Blog Automation Guide

## 🎉 Your Blog is Now Automated!

Your blog now has **19 posts** that will automatically reveal weekly based on their publish dates.

---

## How It Works

### Automatic Weekly Publishing

The blog uses **date filtering** to show only posts where `publishDate <= today`.

**Current Schedule:**

- **Week 1 (Jan 15-22):** 6 posts visible
- **Week 2 (Jan 22):** 1 new post appears (Camera Movement)
- **Week 3 (Jan 29):** 1 new post (Low-Light Cinematography)
- **Week 4 (Feb 5):** 1 new post (Anamorphic vs Spherical)
- **Continues weekly** through April 16

### No Manual Work Required

- Posts automatically appear on their publish date
- No server-side code needed
- No database required
- Works with static hosting (GitHub Pages, Netlify, Vercel)

---

## Adding New Blog Posts

### Option 1: Manual Addition (Recommended)

1. Open `blog_data.json`
2. Add new post to the `posts` array:

```json
{
  "id": 20,
  "title": "Your New Post Title",
  "slug": "your-new-post-slug",
  "category": "tips",
  "excerpt": "Brief description...",
  "content": "Full post content with \\n for line breaks...",
  "featuredImage": "assets/images/your-image.jpg",
  "author": "Aniket Akre",
  "date": "2026-05-01",
  "publishDate": "2026-05-01",
  "readTime": "8 min read",
  "tags": ["tag1", "tag2"]
}
```

3. Save the file
4. Post will automatically appear on the `publishDate`

### Option 2: Batch Creation

Create multiple posts at once with future publish dates:

```json
{
  "posts": [
    { "publishDate": "2026-05-07", ... },
    { "publishDate": "2026-05-14", ... },
    { "publishDate": "2026-05-21", ... },
    { "publishDate": "2026-05-28", ... }
  ]
}
```

---

## Categories

Your blog supports 7 categories:

1. **tips** - Tips & Tutorials
2. **gear** - Gear Reviews
3. **breakdown** - Project Breakdowns
4. **insights** - Industry Insights
5. **direction** - Direction
6. **editing** - Editing
7. **ai** - AI in Filmmaking

---

## Content Guidelines

### Title

- Keep under 60 characters
- Use action words
- Be specific

### Excerpt

- 120-160 characters
- Compelling hook
- Summarize key benefit

### Content

- Use `\n` for line breaks
- Use `\n\n` for paragraphs
- **Bold** with `**text**`
- Lists with `- item`
- Code with backticks

### Featured Image

- 1200x630px recommended
- Place in `assets/images/`
- Use existing portfolio images

### Read Time

- ~200 words per minute
- Round to nearest minute
- Format: "X min read"

---

## Automation Options

### Current Setup: Client-Side Filtering ✅

**Pros:**

- No server needed
- Works with static hosting
- Free
- Simple

**Cons:**

- All posts downloaded (even future ones)
- Can't schedule exact time (only date)

### Advanced: GitHub Actions (Optional)

For more control, use GitHub Actions to auto-deploy:

```yaml
# .github/workflows/deploy.yml
name: Deploy Blog
on:
  schedule:
    - cron: "0 0 * * 1" # Every Monday at midnight
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

### Advanced: Headless CMS (Optional)

For a full CMS experience:

**Contentful (Free tier):**

- Visual editor
- Scheduled publishing
- API integration
- $0/month for basic use

**Sanity (Free tier):**

- Real-time collaboration
- Custom schemas
- Free hosting
- $0/month for 3 users

**Implementation:**

1. Create CMS account
2. Define blog post schema
3. Update `script.js` to fetch from CMS API
4. Write posts in CMS dashboard

---

## Publishing Workflow

### Weekly Routine (5 minutes)

**Every Sunday:**

1. Write 1 new blog post
2. Add to `blog_data.json`
3. Set `publishDate` for next week
4. Commit and push to GitHub

**Result:**

- 52 posts per year
- Consistent content schedule
- Automated publishing

### Batch Creation (1 hour monthly)

**Once per month:**

1. Write 4-5 posts
2. Add all to `blog_data.json`
3. Set weekly publish dates
4. Commit once

**Result:**

- Month of content ready
- No weekly work needed
- Consistent schedule maintained

---

## Content Ideas Generator

### Cinematography Topics

- Lens comparisons
- Lighting setups
- Camera movement techniques
- Color grading tutorials
- Behind-the-scenes breakdowns

### Direction Topics

- Working with actors
- Shot planning
- Storyboarding
- On-set management
- Creative decision-making

### Editing Topics

- Pacing and rhythm
- Sound design
- Color grading
- Workflow optimization
- Software tutorials

### AI Topics

- AI tools for filmmakers
- Automated workflows
- Future predictions
- Ethical considerations
- Practical applications

---

## SEO Optimization

### Title Optimization

- Include main keyword
- Keep under 60 characters
- Make it compelling

### Excerpt Optimization

- Include keywords naturally
- 120-160 characters
- Call to action

### Tags

- 3-5 relevant tags
- Mix broad and specific
- Use consistently

---

## Analytics (Optional)

Track blog performance:

**Google Analytics:**

- Add tracking code to `index.html`
- Monitor page views
- Track popular posts

**Simple Analytics:**

- Privacy-friendly alternative
- No cookies needed
- Beautiful dashboard

---

## Troubleshooting

### Posts Not Appearing

**Check:**

1. `publishDate` is in the past
2. Date format is `YYYY-MM-DD`
3. JSON syntax is valid
4. Browser cache cleared

### Wrong Number of Posts

**Fix:**

1. Open browser console (F12)
2. Check for JavaScript errors
3. Verify `blog_data.json` loads
4. Check date filtering logic

### Categories Not Filtering

**Fix:**

1. Verify `category` field matches filter buttons
2. Check spelling (case-sensitive)
3. Clear browser cache

---

## Next Steps

1. ✅ **Blog is automated** - Posts reveal weekly
2. ✅ **19 posts scheduled** - Through April 16
3. 📝 **Write more posts** - Keep the momentum
4. 📊 **Add analytics** (optional) - Track performance
5. 🚀 **Deploy to production** - Share with the world!

---

## Summary

**What You Have:**

- 19 blog posts (6 visible now, 13 scheduled)
- Automatic weekly publishing
- 7 categories with filtering
- Professional blog layout
- Mobile-responsive design

**What's Automated:**

- Post publishing (date-based)
- Category filtering
- Responsive layout
- SEO optimization

**What You Do:**

- Write new posts
- Add to JSON file
- Set publish dates
- Push to GitHub

**Time Investment:**

- 5 minutes/week to add new post
- OR 1 hour/month for batch creation

Your blog is now a content machine! 🎉
