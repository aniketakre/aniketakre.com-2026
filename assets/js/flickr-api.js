/**
 * Flickr API Service
 * Fetches photos from Flickr albums and prepares them for display
 */

class FlickrAPI {
  constructor() {
    // Using Flickr's public API with your API key
    this.baseUrl = "https://api.flickr.com/services/rest/";
    // Your Flickr API key (second key)
    this.apiKey = "df1d9e1504f7ac9a79a95eec77d83e4";
  }

  /**
   * Fetch photos from a Flickr photoset (album)
   * @param {string} photosetId - The Flickr photoset ID
   * @param {string} userId - The Flickr user ID
   * @returns {Promise<Array>} Array of photo objects
   */
  async getPhotosetPhotos(photosetId, userId) {
    try {
      const url = `${this.baseUrl}?method=flickr.photosets.getPhotos&api_key=${this.apiKey}&photoset_id=${photosetId}&user_id=${userId}&format=json&nojsoncallback=1&extras=description,url_n,url_z,url_c,url_b,url_h`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.stat !== "ok") {
        throw new Error(data.message || "Flickr API error");
      }

      // Map the response to our photo format
      return data.photoset.photo.map((photo) => this.formatPhoto(photo));
    } catch (error) {
      console.error("Error fetching Flickr photos:", error);
      throw error;
    }
  }

  /**
   * Format a Flickr photo object for our gallery
   * @param {Object} photo - Raw photo data from Flickr API
   * @returns {Object} Formatted photo object
   */
  formatPhoto(photo) {
    // Construct image URLs using Flickr's URL format
    const server = photo.server;
    const id = photo.id;
    const secret = photo.secret;

    return {
      id: photo.id,
      title: photo.title || "Untitled",
      description: photo.description?._content || "",

      // Different sizes for different purposes
      thumb: photo.url_n || this.constructUrl(server, id, secret, "n"), // 320px
      medium: photo.url_z || this.constructUrl(server, id, secret, "z"), // 640px
      large: photo.url_c || this.constructUrl(server, id, secret, "c"), // 800px
      full:
        photo.url_b ||
        photo.url_h ||
        this.constructUrl(server, id, secret, "b"), // 1024px or 1600px

      // Flickr page URL
      flickrUrl: `https://www.flickr.com/photos/${photo.owner}/${photo.id}/`,
    };
  }

  /**
   * Construct Flickr image URL manually
   * @param {string} server - Server ID
   * @param {string} id - Photo ID
   * @param {string} secret - Photo secret
   * @param {string} size - Size suffix (n, z, c, b, h)
   * @returns {string} Complete image URL
   */
  constructUrl(server, id, secret, size = "b") {
    return `https://live.staticflickr.com/${server}/${id}_${secret}_${size}.jpg`;
  }

  /**
   * Get album info (title, description, photo count)
   * @param {string} photosetId - The Flickr photoset ID
   * @param {string} userId - The Flickr user ID
   * @returns {Promise<Object>} Album information
   */
  async getPhotosetInfo(photosetId, userId) {
    try {
      const url = `${this.baseUrl}?method=flickr.photosets.getInfo&api_key=${this.apiKey}&photoset_id=${photosetId}&user_id=${userId}&format=json&nojsoncallback=1`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.stat !== "ok") {
        throw new Error(data.message || "Flickr API error");
      }

      return {
        title: data.photoset.title._content,
        description: data.photoset.description._content,
        photoCount: data.photoset.photos,
        created: new Date(data.photoset.date_create * 1000),
        updated: new Date(data.photoset.date_update * 1000),
      };
    } catch (error) {
      console.error("Error fetching photoset info:", error);
      throw error;
    }
  }
}

// Create a global instance
const flickrAPI = new FlickrAPI();
