# Flickr Gallery Integration Guide

## 🎉 Much Easier with Flickr!

Since all your photos are on Flickr, you can use Flickr's embed feature instead of downloading and managing images locally.

---

## How to Get Flickr Embed Code

### Step 1: Go to Your Flickr Album

Visit your album: https://www.flickr.com/photos/187760773@N06/albums/72177720316056883/

### Step 2: Get the Embed Code

1. On the album page, look for **"Share"** button (usually top-right or below album title)
2. Click **"Share album to:"**
3. Look for **"Embed"** option
4. Copy the embed code (it will look like an `<iframe>` or `<a>` tag)

**Example Flickr embed code:**

```html
<a
  data-flickr-embed="true"
  href="https://www.flickr.com/photos/187760773@N06/albums/72177720316056883"
  title="Slider website"
>
  <img
    src="https://live.staticflickr.com/..."
    width="800"
    height="600"
    alt="Slider website"
  />
</a>
<script
  async
  src="//embedr.flickr.com/assets/client-code.js"
  charset="utf-8"
></script>
```

### Step 3: Add to gallery_data.json

Open `gallery_data.json` and paste the Flickr embed code:

```json
{
  "id": "fuveszkert",
  "title": "Füvészkert - Botanical Garden",
  "flickrEmbed": "<a data-flickr-embed=\"true\" href=\"https://www.flickr.com/photos/187760773@N06/albums/YOUR_ALBUM_ID\">...</a><script async src=\"//embedr.flickr.com/assets/client-code.js\"></script>",
  "flickrAlbumUrl": "https://www.flickr.com/photos/187760773@N06/albums/YOUR_ALBUM_ID"
}
```

---

## Quick Setup for All 5 Galleries

### 1. Identify Your Albums

You mentioned these galleries from your old site:

- **Fuveszkert** (Botanical Garden)
- **Kopaszigat** (Island)
- **Airshow** (Aviation)
- **Bakelit** (Music/Band)
- **Insta** (Instagram Highlights)

Find the corresponding Flickr albums for each.

### 2. Get Album IDs

Each Flickr album has a unique ID in the URL:

```
https://www.flickr.com/photos/187760773@N06/albums/72177720316056883
                                                    ^^^^^^^^^^^^^^^^^^^
                                                    This is the Album ID
```

### 3. Update gallery_data.json

For each gallery, update:

1. `flickrEmbed` - Paste the embed code from Flickr
2. `flickrAlbumUrl` - Replace `YOUR_ALBUM_ID` with actual album ID

---

## Example: Complete Gallery Entry

```json
{
  "id": "fuveszkert",
  "title": "Füvészkert - Botanical Garden",
  "slug": "fuveszkert",
  "description": "Exploring the beauty of Budapest's botanical garden through photography.",
  "category": "nature",
  "coverImage": "assets/images/MG_2031.jpg",
  "location": "Budapest, Hungary",
  "year": "2021",
  "flickrEmbed": "<a data-flickr-embed=\"true\" href=\"https://www.flickr.com/photos/187760773@N06/albums/72177720316056883\" title=\"Botanical Garden\"><img src=\"https://live.staticflickr.com/65535/...\" width=\"800\" height=\"600\" alt=\"Botanical Garden\"></a><script async src=\"//embedr.flickr.com/assets/client-code.js\" charset=\"utf-8\"></script>",
  "flickrAlbumUrl": "https://www.flickr.com/photos/187760773@N06/albums/72177720316056883"
}
```

---

## Flickr Embed Options

When getting the embed code, Flickr offers different sizes:

### Recommended Settings:

- **Size**: Medium 800 or Large 1024
- **Layout**: Grid or Slideshow
- **Show**: Album title and photos

### Customization:

You can customize the embed appearance:

- Number of photos to show
- Photo size
- Layout style (grid, slideshow, justified)

---

## Benefits of Using Flickr

✅ **No file management** - Photos stay on Flickr  
✅ **Automatic updates** - Add photos to Flickr album, they appear on site  
✅ **High quality** - Flickr serves optimized images  
✅ **Free hosting** - No storage costs  
✅ **Easy sharing** - Direct links to full albums  
✅ **Professional** - Flickr is trusted for photography

---

## Testing

After adding Flickr embeds:

1. Save `gallery_data.json`
2. Refresh your website (http://localhost:5173)
3. Click on "Galleries" in navigation
4. Click on a gallery card
5. You should see the Flickr album embedded!

---

## Troubleshooting

### Embed not showing?

- Make sure you copied the ENTIRE embed code (including `<script>` tag)
- Check that the code is properly escaped in JSON (use `\"` for quotes)
- Verify the album is set to "Public" on Flickr

### Album link not working?

- Replace `YOUR_ALBUM_ID` with the actual album ID from Flickr URL
- Make sure the URL is complete

### Cover image not showing?

- Cover images use your existing portfolio photos
- Update `coverImage` path if needed

---

## Next Steps

1. ✅ Find your Flickr albums for each gallery
2. ✅ Get embed codes from Flickr
3. ✅ Update `gallery_data.json` with embed codes
4. ✅ Test on localhost
5. ✅ Deploy!

---

## Alternative: Flickr Album URLs Only

If you don't want to embed, you can just link to Flickr:

```json
{
  "flickrEmbed": "",
  "flickrAlbumUrl": "https://www.flickr.com/photos/187760773@N06/albums/72177720316056883"
}
```

This will show a "View on Flickr" button instead of embedding photos.

---

## Summary

**Time to setup**: 10 minutes  
**Difficulty**: Easy  
**Maintenance**: Zero - Flickr handles everything!

Much easier than downloading and managing hundreds of images! 🎉
