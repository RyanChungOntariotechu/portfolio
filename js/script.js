// Portfolio interactions: mobile menu, active-section highlighting, image lightbox,
// copy email, and scroll fade-in.
(function () {
  "use strict";

  const siteHeader = document.querySelector(".siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navPanel = document.getElementById("navPanel");
  const navScrim = document.getElementById("navScrim");
  const navLinks = Array.from(navPanel.querySelectorAll("a"));
  const emailText = document.getElementById("emailText");
  const mobileMedia = window.matchMedia("(max-width: 900px)");

  /*  Mobile sidebar  */
  function initMobileMenu() {
    function setMenuOpen(isOpen) {
      navPanel.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("navOpen", isOpen);
      navScrim.hidden = !isOpen;
    }
    const closeMenu = () => setMenuOpen(false);

    navToggle.addEventListener("click", () => setMenuOpen(!navPanel.classList.contains("open")));
    navScrim.addEventListener("click", closeMenu);
    navLinks.forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    mobileMedia.addEventListener("change", (event) => {
      if (!event.matches) closeMenu();
    });
  }

  /*  Header border once scrolled  */
  function initHeaderBorder() {
    const update = () => siteHeader.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* Highlight the nav link for the section in view  */
  function initActiveSection() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    function update() {
      // On desktop the sidebar sits beside the content; only the mobile top bar adds offset.
      const headerOffset = mobileMedia.matches ? siteHeader.offsetHeight : 0;
      const triggerLine = headerOffset + 120;
      const isAtPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= triggerLine) current = section;
      }
      // At the very bottom, the last section is active even if it is short.
      if (isAtPageBottom) current = sections[sections.length - 1];

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current.id);
      });
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Presentation lightbox ---------- */
  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const image = document.getElementById("lightboxImage");
    const caption = document.getElementById("lightboxCaption");
    const buttons = Array.from(document.querySelectorAll(".shotButton"));
    let currentIndex = 0;

    function showPhoto(index) {
      currentIndex = (index + buttons.length) % buttons.length;
      const button = buttons[currentIndex];
      image.src = button.dataset.full;
      image.alt = button.querySelector("img").alt;
      caption.textContent = button.dataset.caption || "";
    }

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        showPhoto(index);
        lightbox.showModal();
      });
    });

    document.getElementById("lightboxClose").addEventListener("click", () => lightbox.close());
    document.getElementById("lightboxPrev").addEventListener("click", () => showPhoto(currentIndex - 1));
    document.getElementById("lightboxNext").addEventListener("click", () => showPhoto(currentIndex + 1));

    // Clicking the dimmed backdrop (the dialog element itself) closes it.
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
      if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
    });
  }

  /* ---------- Copy email ---------- */
  function initCopyEmail() {
    const copyButton = document.getElementById("copyEmail");

    function selectEmailText() {
      const range = document.createRange();
      range.selectNodeContents(emailText);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }

    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailText.textContent.trim());
        copyButton.textContent = "Copied";
        setTimeout(() => (copyButton.textContent = "Copy"), 1800);
      } catch {
        selectEmailText();
        copyButton.textContent = "Press Ctrl+C";
      }
    });
  }

  /* Fade content in on scroll */
  function initFadeIn() {
    const blocks = document.querySelectorAll("main section:not(#home):not(.glance) > .wrap > *");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.target.classList.toggle("isVisible", entry.isIntersecting));
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    blocks.forEach((block) => {
      block.classList.add("fadeSection");
      observer.observe(block);
    });
  }

  /* Footer year */
  function setFooterYear() {
    document.getElementById("year").textContent = new Date().getFullYear();
  }

  initMobileMenu();
  initHeaderBorder();
  initActiveSection();
  initLightbox();
  initCopyEmail();
  initFadeIn();
  setFooterYear();
})();