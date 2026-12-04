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
     3. FADE-IN ANIMATION WHEN SCROLLING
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
     4. AUTOMATIC YEAR IN THE FOOTER
     Fills <span id="year"></span> so you never need to
     update the copyright year by hand.
     ------------------------------------------------------- */
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

});