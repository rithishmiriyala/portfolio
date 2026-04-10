(function () {
  "use strict";

  const THEME_STORAGE_KEY = "theme";
  const root = document.documentElement;

  function getPreferredTheme() {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      const isDark = theme === "dark";
      toggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      toggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  function setTheme(theme) {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    applyTheme(theme);
  }

  applyTheme(getPreferredTheme());

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  const resumeData = {
    name: "Rithish Miriyala",
    location: "Hyderabad, India",
    email: "rithishmiriyala96@gmail.com",
    phone: "+91 9014077344",
    linkedin: "https://www.linkedin.com/in/rithishmiriyala96",
    summary:
      "Motivated and self-driven Information Technology student with a strong foundation in Python, C, and Artificial Intelligence & Machine Learning. I build real-time projects including IoT systems, web apps, and AI-powered solutions, with a basic understanding of Flutter (Dart).",
    skills: {
      "Programming & Scripting": ["Python", "C", "Data Structures"],
      "AI / ML": ["TensorFlow", "Keras", "Scikit-learn", "OpenCV", "CNNs", "Transfer Learning"],
      "Web & App": ["Flutter (Dart)", "FlutterFlow", "Claude Code"],
      "Cloud & APIs": ["Claude API", "Gemini API"],
      Database: ["MySQL"],
      Tools: ["Git", "GitHub"],
    },
    featuredProjects: [
      {
        title: "Real-Time Facial Emotion Detection",
        meta: "Python · Deep Learning · OpenCV · CNN",
        image: {
          url: "https://images.unsplash.com/photo-1667453466805-75bbf36e8707?auto=format&fit=crop&w=1200&q=70",
          alt: "Fingerprint authentication on a smartphone",
          authorName: "Onur Binay",
          authorUrl: "https://unsplash.com/@onurbinay",
          photoUrl: "https://unsplash.com/photos/Uw_8vSroCSc",
        },
        bullets: [
          "Built a real-time emotion detection system using a CNN + webcam feed.",
          "Used OpenCV for face detection and live image preprocessing.",
          "Classified emotions like happy, sad, and angry for practical AI use cases.",
        ],
        link: "",
      },
      {
        title: "Augmented Reality Cloak (Background Masking)",
        meta: "Python · OpenCV · NumPy",
        image: {
          url: "https://images.unsplash.com/photo-1667424152157-6cc257d0e127?auto=format&fit=crop&w=1200&q=70",
          alt: "Person wearing a dark cloak",
          authorName: "Daniel Obscura",
          authorUrl: "https://unsplash.com/@obscurainc",
          photoUrl: "https://unsplash.com/photos/lS8BRHQz14M",
        },
        bullets: [
          "Implemented an 'invisible cloak' effect via real-time background replacement.",
          "Used HSV color segmentation, pixel masking, and frame differencing.",
          "Focused on stable, high-accuracy object segmentation in live video.",
        ],
        link: "",
      },
      {
        title: "Lumbar Disease Classification Using Deep Learning",
        meta: "Python · TensorFlow · Keras · OpenCV · Transfer Learning",
        image: {
          url: "https://images.unsplash.com/photo-1758691462668-046fd85ceac9?auto=format&fit=crop&w=1200&q=70",
          alt: "Doctor examining MRI scans on a tablet",
          authorName: "Vitaly Gariev",
          authorUrl: "https://unsplash.com/@silverkblack",
          photoUrl: "https://unsplash.com/photos/Wl3hAbxMF80",
        },
        bullets: [
          "Developed a deep learning image classifier for lumbar spine conditions using CNNs.",
          "Preprocessed and augmented imaging datasets with OpenCV to improve generalization.",
          "Fine-tuned pretrained models (e.g., VGG16 / ResNet50 / EfficientNet) via transfer learning.",
        ],
        link: "",
      },
    ],
    experience: [
      {
        title: "Artificial Intelligence Intern",
        org: "BIST Technologies",
        location: "Hyderabad, India",
        dates: "Internship (dates not specified)",
        bullets: [
          "Worked on supervised/unsupervised learning concepts and neural network basics.",
          "Built ML models using Python with TensorFlow, Keras, Scikit-learn, and Pandas.",
          "Performed data cleaning, feature engineering, normalization, and missing-value handling.",
          "Applied OpenCV for image processing tasks like edge detection and segmentation.",
        ],
      },
    ],
    education: [
      {
        school: "SRK Institute of Technology",
        degree: "B.Tech — Information Technology",
        dates: "2021 – 2025",
        meta: "CGPA: 7.26/10",
      },
      {
        school: "Sri Chaitanya Junior College",
        degree: "Intermediate — MPC",
        dates: "2019 – 2021",
        meta: "94.0%",
      },
      {
        school: "Sri Chaitanya School",
        degree: "SSC",
        dates: "2018 – 2019",
        meta: "9.7/10",
      },
    ],
    certifications: [
      "App Development using MIT App Inventor — CS CODENZ",
      "Artificial Intelligence — BIST Technologies",
      "Data Science & AI — Digital Edify Tech",
    ],
  };

  const CONTACT_EMAIL = resumeData.email;

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Hydrate hero + sections from resume data */
  const heroLead = document.getElementById("hero-lead");
  const heroLocation = document.getElementById("hero-location");
  const heroLinkedIn = document.getElementById("hero-linkedin");
  const heroEyebrow = document.getElementById("hero-eyebrow");
  if (heroEyebrow) heroEyebrow.textContent = "Information Technology · AI/ML · Computer Vision";
  if (heroLead) heroLead.textContent = resumeData.summary;
  if (heroLocation) heroLocation.textContent = resumeData.location;
  if (heroLinkedIn) heroLinkedIn.href = resumeData.linkedin;

  const aboutProse = document.getElementById("about-prose");
  if (aboutProse) {
    aboutProse.innerHTML = "";
    const p1 = document.createElement("p");
    p1.textContent =
      "I’m an Information Technology student focused on building practical AI/ML and computer vision projects, and turning ideas into working prototypes.";
    const p2 = document.createElement("p");
    p2.innerHTML = "I’m comfortable with Python, deep learning tools, and Git workflows, and I enjoy learning by shipping real projects.";
    aboutProse.append(p1, p2);
  }

  const skillsList = document.getElementById("skills-list");
  if (skillsList) {
    const seen = new Set();
    Object.values(resumeData.skills).flat().forEach((skill) => {
      if (seen.has(skill)) return;
      seen.add(skill);
      const li = document.createElement("li");
      li.textContent = skill;
      skillsList.appendChild(li);
    });
  }

  const projectGrid = document.getElementById("project-grid");
  if (projectGrid) {
    resumeData.featuredProjects.forEach((p) => {
      const card = document.createElement("article");
      card.className = "project-card";

      if (p.image?.url) {
        const img = document.createElement("img");
        img.className = "project-img";
        img.src = p.image.url;
        img.alt = p.image.alt || "";
        img.loading = "lazy";
        img.decoding = "async";
        card.appendChild(img);
      }

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = p.title;

      const meta = document.createElement("p");
      meta.className = "project-meta";
      meta.textContent = p.meta;

      const desc = document.createElement("ul");
      desc.className = "bullet-list";
      p.bullets.forEach((b) => {
        const li = document.createElement("li");
        li.textContent = b;
        desc.appendChild(li);
      });

      card.append(title, meta, desc);

      if (p.image?.authorName && p.image?.authorUrl && p.image?.photoUrl) {
        const credit = document.createElement("p");
        credit.className = "project-credit";
        credit.innerHTML =
          'Photo by <a target="_blank" rel="noopener noreferrer" href="' +
          p.image.authorUrl +
          '">' +
          p.image.authorName +
          '</a> on <a target="_blank" rel="noopener noreferrer" href="' +
          p.image.photoUrl +
          '">Unsplash</a>.';
        card.appendChild(credit);
      }

      if (p.link) {
        const a = document.createElement("a");
        a.className = "project-link";
        a.href = p.link;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "View →";
        card.appendChild(a);
      }

      projectGrid.appendChild(card);
    });
  }

  const experienceList = document.getElementById("experience-list");
  if (experienceList) {
    resumeData.experience.forEach((e) => {
      const card = document.createElement("div");
      card.className = "card";

      const top = document.createElement("div");
      top.className = "card-title-row";

      const left = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "card-title";
      title.textContent = `${e.title} · ${e.org}`;
      const subtitle = document.createElement("p");
      subtitle.className = "card-subtitle";
      subtitle.textContent = `${e.location}`;
      left.append(title, subtitle);

      const meta = document.createElement("p");
      meta.className = "card-meta";
      meta.textContent = e.dates;

      top.append(left, meta);

      const ul = document.createElement("ul");
      ul.className = "bullet-list";
      e.bullets.forEach((b) => {
        const li = document.createElement("li");
        li.textContent = b;
        ul.appendChild(li);
      });

      card.append(top, ul);
      experienceList.appendChild(card);
    });
  }

  const educationList = document.getElementById("education-list");
  if (educationList) {
    resumeData.education.forEach((ed) => {
      const card = document.createElement("div");
      card.className = "card";

      const top = document.createElement("div");
      top.className = "card-title-row";

      const left = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "card-title";
      title.textContent = ed.school;
      const subtitle = document.createElement("p");
      subtitle.className = "card-subtitle";
      subtitle.textContent = ed.degree;
      left.append(title, subtitle);

      const meta = document.createElement("p");
      meta.className = "card-meta";
      meta.textContent = ed.dates;

      top.append(left, meta);

      if (ed.meta) {
        const extra = document.createElement("p");
        extra.className = "card-subtitle";
        extra.textContent = ed.meta;
        card.append(top, extra);
      } else {
        card.appendChild(top);
      }

      educationList.appendChild(card);
    });
  }

  const certList = document.getElementById("certifications-list");
  if (certList) {
    resumeData.certifications.forEach((c) => {
      const li = document.createElement("li");
      li.textContent = c;
      certList.appendChild(li);
    });
  }

  /* Profile image: show initials if assets/profile.jpg is missing */
  const profileImg = document.getElementById("profile-img");
  const profileFallback = document.getElementById("profile-fallback");
  if (profileImg && profileFallback) {
    profileImg.addEventListener("load", function () {
      // Loaded successfully; keep layout stable.
    });
    profileImg.addEventListener("error", function () {
      profileImg.classList.add("is-hidden");
      profileFallback.classList.add("is-visible");
    });
    if (profileImg.complete && profileImg.naturalWidth === 0) {
      profileImg.dispatchEvent(new Event("error"));
    }
  }

  /* Mobile nav */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* CTA: scroll to featured projects + toast */
  const ctaProjects = document.getElementById("cta-projects");
  const projectsSection = document.getElementById("projects");
  const ctaToast = document.getElementById("cta-toast");
  if (ctaProjects && projectsSection) {
    ctaProjects.addEventListener("click", function () {
      projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      if (ctaToast) {
        ctaToast.textContent = "Scrolled to Featured projects.";
        window.clearTimeout(ctaProjects._toastTimer);
        ctaProjects._toastTimer = window.setTimeout(function () {
          ctaToast.textContent = "";
        }, 3200);
      }
    });
  }

  /* Contact: reveal email on button click */
  const contactBtn = document.getElementById("contact-btn");
  const contactReveal = document.getElementById("contact-reveal");
  const mailtoLink = document.getElementById("mailto-link");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (contactBtn && contactReveal && mailtoLink) {
    const mailto = "mailto:" + CONTACT_EMAIL;
    mailtoLink.href = mailto;
    mailtoLink.textContent = CONTACT_EMAIL;
    if (copyEmailBtn) {
      copyEmailBtn.disabled = false;
    }

    contactBtn.addEventListener("click", function () {
      const hidden = contactReveal.hasAttribute("hidden");
      if (hidden) {
        contactReveal.removeAttribute("hidden");
        contactBtn.textContent = "Hide email";
      } else {
        contactReveal.setAttribute("hidden", "");
        contactBtn.textContent = "Show email";
      }
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        const ctaToast = document.getElementById("cta-toast");
        if (ctaToast) {
          ctaToast.textContent = "Email copied to clipboard.";
          window.clearTimeout(copyEmailBtn._toastTimer);
          copyEmailBtn._toastTimer = window.setTimeout(function () {
            ctaToast.textContent = "";
          }, 2500);
        }
      } catch {
        // If clipboard isn't available, fall back to revealing email.
        const contactReveal = document.getElementById("contact-reveal");
        if (contactReveal) contactReveal.removeAttribute("hidden");
      }
    });
  }

  /* Back to top */
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
