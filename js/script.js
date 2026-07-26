const WHATSAPP_NUMBER = "919971851481";

function normalizePathname(pathname) {
  const clean = pathname.split("/").pop() || "index.html";
  return clean.toLowerCase();
}

function buildLeadMessage(form) {
  const name = form.querySelector('[name="name"]')?.value.trim() || "";
  const phone = form.querySelector('[name="phone"]')?.value.trim() || "";
  const email = form.querySelector('[name="email"]')?.value.trim() || "";
  const service = form.querySelector('[name="service"]')?.value.trim() || "";
  const message = form.querySelector('[name="message"]')?.value.trim() || "";

  return [
    "Hello, I would like to enquire about your services.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : "",
    service ? `Service: ${service}` : "",
    message ? `Message: ${message}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function validateLeadForm(form) {
  const name = form.querySelector('[name="name"]')?.value.trim() || "";
  const phone = form.querySelector('[name="phone"]')?.value.trim() || "";
  const service = form.querySelector('[name="service"]')?.value.trim() || "";
  const phoneOk = /^[6-9]\d{9}$/.test(phone.replace(/\s+/g, ""));

  if (!name) {
    return "Please enter your name.";
  }

  if (!phoneOk) {
    return "Please enter a valid 10-digit mobile number.";
  }

  if (service === "Select Service") {
    return "Please select a service.";
  }

  return "";
}

document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("slatLoader");

  if (loader) {
    window.setTimeout(() => {
      loader.style.display = "none";
    }, 900);
  }

  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  const onScroll = () => {
    if (!header) {
      return;
    }

    if (window.scrollY > 12) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const closeNav = () => {
    if (!mainNav || !navToggle) {
      return;
    }

    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  };

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("nav-open", isOpen);
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 780) {
        closeNav();
      }
    });
  }

  const currentPage = normalizePathname(window.location.pathname);
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const href = normalizePathname(link.getAttribute("href") || "");
    const isActive = href === currentPage;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const revealTargets = document.querySelectorAll(
    ".service-card, .testimonial-card, .why-item, .process-step, .stat-block, .gallery-grid img, .why-card, .counter-box, .blog-card, .gallery-item",
  );

  if ("IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.setAttribute("data-reveal", ""));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  document.querySelectorAll("[data-enquiry-form]").forEach((form) => {
    const noteTarget = form.getAttribute("data-note-target");
    const note = noteTarget ? document.getElementById(noteTarget) : null;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const error = validateLeadForm(form);

      if (note) {
        note.textContent = "";
      }

      if (error) {
        if (note) {
          note.style.color = "var(--clay)";
          note.textContent = error;
        }
        return;
      }

      const message = buildLeadMessage(form);
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      if (note) {
        const name =
          form.querySelector('[name="name"]')?.value.trim() || "there";
        note.style.color = "var(--forest)";
        note.textContent = `Thanks ${name}! Opening WhatsApp so you can send your enquiry.`;
      }

      window.open(url, "_blank", "noopener");
      form.reset();
    });
  });

  document.querySelectorAll("#subscribeForm").forEach((subscribeForm) => {
    subscribeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = subscribeForm.querySelector("input");

      if (!input || !input.value.trim()) {
        return;
      }

      input.value = "";
      input.placeholder = "Subscribed! ✓";
    });
  });

  const year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const slider = document.querySelector("#heroSlider");
  if (slider && window.bootstrap?.Carousel) {
    new window.bootstrap.Carousel(slider, {
      interval: 5000,
      ride: "carousel",
      pause: false,
      wrap: true,
      touch: true,
    });
  }
});
