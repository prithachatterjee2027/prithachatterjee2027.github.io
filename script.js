/* =========================================================
   PRITHA CHATTERJEE - PORTFOLIO WEBSITE
   File: script.js
   Plain JavaScript only. No libraries needed.
   It works together with index.html and style.css.
   ========================================================= */

/* Wait until the whole page has loaded before running anything */
document.addEventListener("DOMContentLoaded", function () {

  /* -------------------------------------------------------
     0. SWITCH ON THE "JS-ENABLED" MODE
     style.css only hides the fade-in elements when this class
     exists, so your content never disappears if JavaScript fails.
     ------------------------------------------------------- */
  document.documentElement.classList.add("js-enabled");


  /* -------------------------------------------------------
     1. MOBILE MENU (hamburger button)
     Clicking the button adds or removes the classes that
     style.css uses to show or hide the menu.
     ------------------------------------------------------- */
  var navToggle = document.getElementById("nav-toggle");
  var navMenu   = document.getElementById("nav-menu");
  var navLinks  = document.querySelectorAll(".nav-link");

  function openMenu() {
    navMenu.classList.add("open");
    navToggle.classList.add("active");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
  }

  function closeMenu() {
    navMenu.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  if (navToggle && navMenu) {
    // Click the hamburger: open if closed, close if open
    navToggle.addEventListener("click", function () {
      if (navMenu.classList.contains("open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close the menu after tapping any menu link (phones and tablets)
    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Close the menu when the Escape key is pressed
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Close the menu when tapping anywhere outside it
    document.addEventListener("click", function (event) {
      var clickedInsideMenu = navMenu.contains(event.target);
      var clickedButton     = navToggle.contains(event.target);
      if (!clickedInsideMenu && !clickedButton) {
        closeMenu();
      }
    });

    // Reset the menu if the window grows back to laptop size
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) {
        closeMenu();
      }
    });
  }


  /* -------------------------------------------------------
     2. HEADER SHADOW + ACTIVE MENU LINK
     Both depend on how far the page has been scrolled.
     ------------------------------------------------------- */
  var header = document.querySelector(".site-header");

  // All sections that have an id (home, about, experience, ...)
  var sections = document.querySelectorAll("main section[id]");

  // The Certifications section has no menu link of its own,
  // so we highlight "Expertise" while you are viewing it.
  var linkForSection = {
    certifications: "expertise"
  };

  function updateOnScroll() {
    var scrollPosition = window.scrollY;

    // 2a. Add a shadow under the header after scrolling a little
    if (header) {
      if (scrollPosition > 10) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    // 2b. Work out which section is currently on screen
    var currentId = "home";
    var offset = 120; // a small buffer so the highlight changes at a natural moment

    sections.forEach(function (section) {
      if (section.offsetTop - offset <= scrollPosition) {
        currentId = section.id;
      }
    });

    // If the visitor reached the very bottom, highlight the last section
    var reachedBottom =
      window.innerHeight + scrollPosition >= document.body.offsetHeight - 2;
    if (reachedBottom && sections.length > 0) {
      currentId = sections[sections.length - 1].id;
    }

    // Use the mapped menu name if there is one
    var menuId = linkForSection[currentId] || currentId;

    // Add "active" to the matching menu link, remove it from the others
    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + menuId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  window.addEventListener("scroll", updateOnScroll);
  updateOnScroll(); // run once when the page first loads


  /* -------------------------------------------------------
     3. TEACHING VIDEOS
     Builds the video cards from the list in videos.js.
     To add a video, you only edit videos.js (not this file).
     ------------------------------------------------------- */
  var videoGrid    = document.getElementById("video-grid");
  var videoMoreBtn = document.getElementById("video-more-btn");
  var VIDEOS_SHOWN_AT_FIRST = 6;   // how many cards show before "Show more"

  // Turn "2026-12-24" into "24 Dec 2026"
  function formatVideoDate(text) {
    if (!text) { return ""; }
    var d = new Date(text + "T00:00:00");
    if (isNaN(d.getTime())) { return text; }
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  // Small helper: create an element with a class and optional text
  function makeElement(tag, className, text) {
    var el = document.createElement(tag);
    if (className) { el.className = className; }
    if (text) { el.textContent = text; }
    return el;
  }

  // Build one video card
  function buildVideoCard(video) {
    var card  = makeElement("article", "video-card");
    var frame = makeElement("div", "video-frame");

    if (video.youtube) {
      // YouTube video (privacy-friendly address)
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + video.youtube;
      iframe.title = video.title || "Teaching video";
      iframe.loading = "lazy";
      iframe.allowFullscreen = true;
      iframe.setAttribute("allow", "accelerometer; encrypted-media; picture-in-picture");
      frame.appendChild(iframe);
    } else {
      // Video file stored in the assets folder
      var player = document.createElement("video");
      player.controls = true;
      player.preload = "metadata";          // loads only the first frame, keeps the page fast
      player.setAttribute("playsinline", "");
      if (video.poster) { player.poster = video.poster; }
      var source = document.createElement("source");
      source.src = video.file + "#t=0.1";   // #t=0.1 shows a thumbnail on phones
      source.type = "video/mp4";
      player.appendChild(source);
      player.appendChild(document.createTextNode("Your browser cannot play this video."));
      frame.appendChild(player);
    }
    card.appendChild(frame);

    var body = makeElement("div", "video-body");
    body.appendChild(makeElement("h4", "", video.title || "Untitled video"));
    if (video.description) {
      body.appendChild(makeElement("p", "", video.description));
    }

    // Small line with topic, duration and date
    var meta = makeElement("div", "video-meta");
    if (video.topic)    { meta.appendChild(makeElement("span", "video-topic", video.topic)); }
    if (video.duration) { meta.appendChild(makeElement("span", "", video.duration)); }
    var niceDate = formatVideoDate(video.date);
    if (niceDate)       { meta.appendChild(makeElement("span", "", niceDate)); }
    if (meta.children.length > 0) { body.appendChild(meta); }

    card.appendChild(body);
    return card;
  }

  if (videoGrid) {
    // TEACHING_VIDEOS comes from videos.js. Copy it, then sort newest first.
    var allVideos = (typeof TEACHING_VIDEOS !== "undefined" ? TEACHING_VIDEOS : []).slice();
    allVideos.sort(function (a, b) {
      return (b.date || "").localeCompare(a.date || "");
    });

    if (allVideos.length === 0) {
      videoGrid.appendChild(makeElement("p", "video-empty", "Videos are coming soon."));
    } else {
      var cards = allVideos.map(buildVideoCard);
      cards.forEach(function (card, index) {
        if (index >= VIDEOS_SHOWN_AT_FIRST) { card.hidden = true; }
        videoGrid.appendChild(card);
      });

      // "Show more videos" button appears only when there are extra videos
      var hiddenCount = cards.length - VIDEOS_SHOWN_AT_FIRST;
      if (hiddenCount > 0 && videoMoreBtn) {
        videoMoreBtn.textContent = "Show more videos (" + hiddenCount + " more)";
        videoMoreBtn.hidden = false;
        videoMoreBtn.addEventListener("click", function () {
          cards.forEach(function (card) { card.hidden = false; });
          videoMoreBtn.hidden = true;
        });
      }
    }

    // When one video starts playing, pause any other video that is playing
    document.addEventListener("play", function (event) {
      var playing = event.target;
      document.querySelectorAll(".video-card video").forEach(function (other) {
        if (other !== playing) { other.pause(); }
      });
    }, true);
  }


  /* -------------------------------------------------------
     4. FADE-IN ANIMATION WHEN SCROLLING
     Every element with class "reveal" in index.html fades in
     the first time it comes into view.
     ------------------------------------------------------- */
  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      { threshold: 0.12 } // starts when about 12% of the item is visible
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    // Very old browsers: simply show everything
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }


  /* -------------------------------------------------------
     5. AUTOMATIC YEAR IN THE FOOTER
     Fills <span id="year"></span> so you never need to
     update the copyright year by hand.
     ------------------------------------------------------- */
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

});