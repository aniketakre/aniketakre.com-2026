document.addEventListener("DOMContentLoaded", () => {
  // Extracted Data
  const siteData = {
    images: [
      "assets/images/1.gif",
      "assets/images/49789018893_727c39383d_o-1024x683.jpg",
      "assets/images/MG_2228.jpg",
      "assets/images/MG_2023.jpg",
      "assets/images/21319081_10154704977522056_7029310517805541529_o.jpg",
      "assets/images/MG_0848.jpg",
      "assets/images/MG_3110.jpg",
      "assets/images/MG_2220.jpg",
      "assets/images/2g.jpg",
      "assets/images/MG_0688.jpg",
      "assets/images/MG_3514.jpg",
      "assets/images/00493900.jpg",
      "assets/images/IMG_1902.jpg",
      "assets/images/IMG_0339.jpg",
      "assets/images/00041200.jpg",
      "assets/images/IMG_1834.jpg",
      "assets/images/21427142_10154707156827056_2209972088522140978_o.jpg",
      "assets/images/00051700.jpg",
      "assets/images/IMG_0023.jpg",
      "assets/images/IMG_0017-4.jpg",
      "assets/images/IMG_0067.jpg",
      "assets/images/3.jpg",
    ],
    aboutText:
      "My name is Aniket Akre, I’m a Cinematographer, Director & Editor.\n\nThe world without photography will be meaningless to us if there is no light and color, which opens up our minds and expresses passion. Photos are inspired by light, color, creative perspective, techniques & personalities.\n\nBorn in Mumbai – India and now living in Budapest – Hungary.\nAniket is one of the sensible Cinematographers who put his efforts to make the story alive through his best inputs, efforts, and hard work.\nStarting from Bollywood in India he was motivated to work as Cinematographer by his Dad who works in Bollywood in the capacity of Director.\nAssisting his Dad in Direction from early age, he then shifted his goal to the Photography section.\nGaining experience in Direction and Photography he has also attended the cinematography course in Budapest Hungary.\nToday he is settled in Budapest Hungary and has done various projects.",
    videos: [
      {
        title: "Coastal Connect Intro",
        link: "https://www.youtube.com/watch?v=ovFGNiY7t8E",
      },
      {
        title: "Spirit Dance Company",
        link: "https://www.youtube.com/watch?v=Fg2L3NVtMr8",
      },
      {
        title: "4 Indians In Hungary",
        link: "https://www.youtube.com/watch?v=NEgtdBJOUhw",
      },
      {
        title: "Get Set Roar",
        link: "https://www.youtube.com/watch?v=VYJWa33yCiU",
      },
      {
        title: "Matthieu Nieto (FR)",
        link: "https://www.youtube.com/watch?v=kivCh81sm1s",
      },
      {
        title: "Moveo Dance Company",
        link: "https://www.youtube.com/watch?v=5LCixYzEDR4",
      },
      {
        title: "FootPrints by Bakelit",
        link: "https://www.youtube.com/watch?v=pP1wbH01uXs",
      },
      {
        title: "Szikra - Spark - Time Lapse",
        link: "https://www.youtube.com/watch?v=gf_yHkGSh7Q",
      },
      {
        title: "Bratislava Castle 4K",
        link: "https://www.youtube.com/watch?v=wKmadwHdBUI",
      },
    ],
  };

  // --- Initialization ---

  // 1. Loader (Countdown)
  const countElement = document.querySelector(".count");
  let count = 3;
  const countdown = setInterval(() => {
    count--;
    if (count > 0) {
      if (countElement) countElement.innerText = count;
    } else {
      clearInterval(countdown);
      const loader = document.getElementById("loader");
      loader.style.opacity = "0";
      setTimeout(() => (loader.style.display = "none"), 500);
    }
  }, 800); // slightly faster than real seconds for UX

  // 2. Populate About
  document.getElementById("bio-text").innerHTML = siteData.aboutText.replace(
    /\n/g,
    "<br>",
  );
  // Set profile image
  document.getElementById("profile-img").src = "assets/images/profile.jpg";

  // 3. Populate Videos
  const videoGrid = document.getElementById("video-grid");
  siteData.videos.forEach((video) => {
    const videoId = getYouTubeID(video.link);
    if (videoId) {
      const el = document.createElement("div");
      el.className = "video-item";
      el.innerHTML = `
                <img class="video-thumb" src="https://img.youtube.com/vi/${videoId}/maxresdefault.jpg" loading="lazy">
                <div class="play-icon"><i class="fas fa-play-circle"></i></div>
                <div class="video-title">${video.title}</div>
            `;
      el.onclick = () => openVideoModal(videoId);
      videoGrid.appendChild(el);
    }
  });

  // 4. Populate Gallery
  const photoGrid = document.getElementById("photo-grid");
  siteData.images.forEach((imgSrc) => {
    // Filter out very small images or assets if needed (already done in JSON gen ideally)
    const imgName = imgSrc.split("/").pop();
    // Check if it exists in our local list logic is hard without server-side check,
    // but we assume the download script worked and mapped URLs to assets/images/filename.
    // The JSON above uses local paths for safety.

    const el = document.createElement("div");
    el.className = "gallery-item";
    el.innerHTML = `<img src="${imgSrc}" loading="lazy">`;
    el.onclick = () => openLightbox(imgSrc);
    photoGrid.appendChild(el);
  });

  // --- Interactions ---

  // Custom Cursor
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorCircle = document.querySelector(".cursor-circle");
  let mouseX = 0,
    mouseY = 0;
  let cursorX = 0,
    cursorY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";
  });

  // Smooth follow for circle
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    cursorCircle.style.left = cursorX + "px";
    cursorCircle.style.top = cursorY + "px";
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effect
  const hoverables = document.querySelectorAll(
    "a, button, input, .video-item, .gallery-item",
  );
  hoverables.forEach((el) => {
    el.addEventListener("mouseenter", () =>
      document.querySelector(".cursor").classList.add("hovered"),
    );
    el.addEventListener("mouseleave", () =>
      document.querySelector(".cursor").classList.remove("hovered"),
    );
  });

  // Comparison Slider
  const slider = document.getElementById("slider");
  const foreground = document.querySelector(".img-foreground");
  if (slider) {
    slider.addEventListener("input", (e) => {
      const val = e.target.value;
      foreground.style.width = val + "%";
    });
  }

  // Scroll Reveal Observer
  const observerOptions = { threshold: 0.2 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, observerOptions);

  document
    .querySelectorAll(".reveal-text, .reveal-img")
    .forEach((el) => observer.observe(el));

  // Filters
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      const items = document.querySelectorAll(".video-item");

      items.forEach((item) => {
        // Mock logic: randomly hiding some for demo since we don't have real categories in JSON yet
        // In real app, we'd check item.dataset.category
        if (filter === "all") {
          item.style.display = "block";
        } else {
          // Simple text match demo for extracted titles
          const title = item
            .querySelector(".video-title")
            .innerText.toLowerCase();
          if (
            filter === "commercial" &&
            (title.includes("intro") || title.includes("ees"))
          ) {
            item.style.display = "block";
          } else if (
            filter === "narrative" &&
            (title.includes("dance") || title.includes("film"))
          ) {
            item.style.display = "block";
          } else if (
            filter === "timelapse" &&
            (title.includes("time") || title.includes("lapse"))
          ) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        }
      });
    });
  });

  // 3D Tilt Effect
  const tiltCards = document.querySelectorAll(
    ".video-item, .gallery-item, .about-image",
  );
  tiltCards.forEach((card) => {
    card.classList.add("tilt-card"); // Ensure class is present
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = `perspective(1000px) rotateX(0) rotateY(0)`;
    });
  });

  // Contact Form
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = document.querySelector(".btn-submit");
      const originalText = btn.innerText;
      btn.innerText = "Sending...";
      setTimeout(() => {
        btn.innerText = "Message Sent!";
        btn.style.borderColor = "#0f0";
        btn.style.color = "#0f0";
        e.target.reset();
        setTimeout(() => {
          btn.innerText = originalText;
          btn.style.borderColor = "var(--primary-color)";
          btn.style.color = "var(--primary-color)";
        }, 3000);
      }, 1500);
    });
  }

  // Navbar Scroll
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mobile Menu
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  hamburger.addEventListener("click", () => {
    navLinks.style.display =
      navLinks.style.display === "flex" ? "none" : "flex";
    if (navLinks.style.display === "flex") {
      navLinks.style.flexDirection = "column";
      navLinks.style.position = "absolute";
      navLinks.style.top = "70px";
      navLinks.style.right = "0";
      navLinks.style.backgroundColor = "rgba(0,0,0,0.9)";
      navLinks.style.width = "100%";
      navLinks.style.padding = "20px";
    }
  });

  // Modals
  const videoModal = document.getElementById("video-modal");
  const modalIframe = document.getElementById("modal-iframe");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  window.openVideoModal = (id) => {
    videoModal.style.display = "flex";
    modalIframe.src = `https://www.youtube.com/embed/${id}?autoplay=1`;
  };

  window.openLightbox = (src) => {
    lightbox.style.display = "flex";
    lightboxImg.src = src;
  };

  document.querySelectorAll(".close-modal").forEach(
    (b) =>
      (b.onclick = () => {
        videoModal.style.display = "none";
        modalIframe.src = "";
      }),
  );

  document.querySelectorAll(".close-lightbox").forEach(
    (b) =>
      (b.onclick = () => {
        lightbox.style.display = "none";
      }),
  );

  window.onclick = (e) => {
    if (e.target === videoModal) {
      videoModal.style.display = "none";
      modalIframe.src = "";
    }
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  };

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  // --- Blog Functionality ---
  let blogPosts = [];

  // Load blog data
  fetch("blog_data.json")
    .then((response) => response.json())
    .then((data) => {
      // Filter posts by publish date (only show posts that are published)
      const today = new Date();
      blogPosts = data.posts.filter((post) => {
        const publishDate = new Date(post.publishDate);
        return publishDate <= today;
      });
      renderBlogPosts(blogPosts);
    })
    .catch((error) => console.log("Blog data not loaded:", error));

  function renderBlogPosts(posts) {
    const blogGrid = document.getElementById("blog-grid");
    if (!blogGrid) return;

    blogGrid.innerHTML = "";

    posts.forEach((post) => {
      const card = document.createElement("div");
      card.className = "blog-card";
      card.setAttribute("data-category", post.category);
      card.innerHTML = `
        <img src="${post.featuredImage}" alt="${post.title}" class="blog-card-image" loading="lazy">
        <div class="blog-card-content">
          <span class="blog-card-category">${getCategoryLabel(post.category)}</span>
          <h3 class="blog-card-title">${post.title}</h3>
          <p class="blog-card-excerpt">${post.excerpt}</p>
          <div class="blog-card-meta">
            <div class="blog-card-date">
              <i class="far fa-calendar"></i>
              ${formatDate(post.date)}
            </div>
            <div class="blog-card-readtime">
              <i class="far fa-clock"></i>
              ${post.readTime}
            </div>
          </div>
        </div>
      `;
      card.onclick = () => openBlogModal(post);
      blogGrid.appendChild(card);
    });
  }

  function getCategoryLabel(category) {
    const labels = {
      tips: "Tips & Tutorials",
      gear: "Gear Reviews",
      breakdown: "Project Breakdown",
      insights: "Industry Insights",
      direction: "Direction",
      editing: "Editing",
      ai: "AI in Filmmaking",
    };
    return labels[category] || category;
  }

  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  // Blog filtering
  const blogFilterBtns = document.querySelectorAll(".blog-filter-btn");
  blogFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      blogFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.category;
      if (category === "all") {
        renderBlogPosts(blogPosts);
      } else {
        const filtered = blogPosts.filter((post) => post.category === category);
        renderBlogPosts(filtered);
      }
    });
  });

  // Blog Modal
  function openBlogModal(post) {
    // Create modal if it doesn't exist
    let modal = document.getElementById("blog-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "blog-modal";
      modal.className = "blog-modal";
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="blog-modal-content">
        <span class="blog-modal-close">&times;</span>
        <img src="${post.featuredImage}" alt="${post.title}" class="blog-modal-image">
        <span class="blog-card-category">${getCategoryLabel(post.category)}</span>
        <h1 class="blog-modal-title">${post.title}</h1>
        <div class="blog-modal-meta">
          <div><i class="far fa-calendar"></i> ${formatDate(post.date)}</div>
          <div><i class="far fa-user"></i> ${post.author}</div>
          <div><i class="far fa-clock"></i> ${post.readTime}</div>
        </div>
        <div class="blog-modal-body">${post.content}</div>
      </div>
    `;

    modal.style.display = "block";

    // Close modal
    const closeBtn = modal.querySelector(".blog-modal-close");
    closeBtn.onclick = () => {
      modal.style.display = "none";
    };

    window.onclick = (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    };
  }

  // --- Touch Swipe Gestures for Gallery ---
  const galleryWrapper = document.querySelector(".gallery-wrapper");
  if (galleryWrapper) {
    let touchStartX = 0;
    let touchEndX = 0;
    let currentIndex = 0;
    const galleryItems = document.querySelectorAll(".gallery-item");

    galleryWrapper.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true },
    );

    galleryWrapper.addEventListener(
      "touchend",
      (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
      },
      { passive: true },
    );

    function handleSwipe() {
      const swipeThreshold = 50;
      if (touchEndX < touchStartX - swipeThreshold) {
        // Swipe left - next
        currentIndex = Math.min(currentIndex + 1, galleryItems.length - 1);
        scrollToGalleryItem(currentIndex);
      }
      if (touchEndX > touchStartX + swipeThreshold) {
        // Swipe right - previous
        currentIndex = Math.max(currentIndex - 1, 0);
        scrollToGalleryItem(currentIndex);
      }
    }

    function scrollToGalleryItem(index) {
      if (galleryItems[index]) {
        galleryItems[index].scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }

  // --- Video Commenting System (localStorage demo) ---
  const videoComments = JSON.parse(
    localStorage.getItem("videoComments") || "{}",
  );

  // Add comment UI to video items
  document.querySelectorAll(".video-item").forEach((item, index) => {
    const overlay = document.createElement("div");
    overlay.className = "video-comment-overlay";
    overlay.innerHTML = `
      <button class="comment-btn" style="background: var(--primary-color); color: black; border: none; padding: 0.5rem 1rem; cursor: pointer; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">
        <i class="far fa-comment"></i> Add Note
      </button>
    `;
    item.style.position = "relative";
    item.appendChild(overlay);

    overlay.querySelector(".comment-btn").onclick = (e) => {
      e.stopPropagation();
      const comment = prompt("Add a note about this video:");
      if (comment) {
        const videoId = `video-${index}`;
        if (!videoComments[videoId]) videoComments[videoId] = [];
        videoComments[videoId].push({
          text: comment,
          timestamp: new Date().toISOString(),
        });
        localStorage.setItem("videoComments", JSON.stringify(videoComments));
        alert("Note saved!");
      }
    };
  });

  // --- Photo Galleries Functionality ---
  let galleries = [];

  // Load gallery data
  fetch("gallery_data.json")
    .then((response) => response.json())
    .then((data) => {
      galleries = data.galleries;
      renderGalleries(galleries);
    })
    .catch((error) => console.log("Gallery data not loaded:", error));

  function renderGalleries(galleries) {
    const galleryGrid = document.getElementById("gallery-grid");
    if (!galleryGrid) return;

    galleryGrid.innerHTML = "";

    galleries.forEach((gallery) => {
      const card = document.createElement("div");
      card.className = "gallery-card";
      card.innerHTML = `
        <div class="gallery-card-image" style="background-image: url('${gallery.coverImage}')">
          <div class="gallery-card-overlay">
            <h3>${gallery.title}</h3>
            <p>${gallery.description}</p>
            <div class="gallery-card-meta">
              <span><i class="fas fa-map-marker-alt"></i> ${gallery.location}</span>
              <span><i class="far fa-calendar"></i> ${gallery.year}</span>
            </div>
          </div>
        </div>
      `;
      card.onclick = () => openGalleryViewer(gallery);
      galleryGrid.appendChild(card);
    });
  }

  function openGalleryViewer(gallery) {
    // Create gallery viewer modal
    let modal = document.getElementById("gallery-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "gallery-modal";
      modal.className = "gallery-modal";
      document.body.appendChild(modal);
    }

    // Extract album ID from Flickr URL
    const albumId = gallery.flickrAlbumUrl
      ? gallery.flickrAlbumUrl.split("/albums/")[1]
      : "";
    const userId = "187760773@N06";

    // Create Flickr slideshow iframe URL
    const slideshowUrl = albumId
      ? `https://www.flickr.com/photos/${userId}/albums/${albumId}/player/`
      : "";

    // Display gallery with Flickr slideshow
    modal.innerHTML = `
      <div class="gallery-modal-content">
        <span class="gallery-modal-close">&times;</span>
        <h2 class="gallery-modal-title">${gallery.title}</h2>
        <p class="gallery-modal-description">${gallery.description}</p>
        <div class="gallery-modal-meta">
          <span><i class="fas fa-map-marker-alt"></i> ${gallery.location}</span>
          <span><i class="far fa-calendar"></i> ${gallery.year}</span>
        </div>
        ${
          slideshowUrl
            ? `<div class="flickr-slideshow-container">
                <iframe 
                  src="${slideshowUrl}" 
                  width="100%" 
                  height="600" 
                  frameborder="0" 
                  allowfullscreen 
                  webkitallowfullscreen 
                  mozallowfullscreen 
                  oallowfullscreen 
                  msallowfullscreen
                  style="border-radius: 8px;">
                </iframe>
              </div>`
            : `<div class="gallery-placeholder">
                <i class="fab fa-flickr"></i>
                <p>Gallery slideshow not available</p>
              </div>`
        }
        ${
          gallery.flickrAlbumUrl
            ? `<div style="text-align: center; margin-top: 2rem;">
                <a href="${gallery.flickrAlbumUrl}" target="_blank" rel="noopener" class="flickr-view-btn">
                  <i class="fab fa-flickr"></i> View Full Album on Flickr
                </a>
              </div>`
            : ""
        }
      </div>
    `;

    modal.style.display = "block";

    // Close modal handlers
    const closeBtn = modal.querySelector(".gallery-modal-close");
    closeBtn.onclick = () => {
      modal.style.display = "none";
    };

    window.onclick = (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    };
  }

  // Helper
  function getYouTubeID(url) {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  }
});
