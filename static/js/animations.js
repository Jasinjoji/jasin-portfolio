const textContainer = document.getElementById("heroText");
const text = textContainer.innerText;

textContainer.innerHTML = "";

[...text].forEach((char, i) => {
  const span = document.createElement("span");
  span.textContent = char === " " ? "\u00A0" : char;
  span.style.animationDelay = `${i * 0.06}s`;
  textContainer.appendChild(span);
});
// Typewriter effect
(function () {
  const el = document.getElementById("typed");
  if (!el) return;

  const full = el.textContent;
  el.textContent = "";
  let i = 0;

  function step() {
    if (i <= full.length) {
      el.textContent = full.slice(0, i);
      i++;
      setTimeout(step, 40);
    }
  }

  step();
})();

// FIXED Intersection Observer for showing cards
(function () {
  const targets = document.querySelectorAll(
    ".project-card, .profile-card, .about-inner, .contact-card, .contact-info-card"
  );

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("inview");
          io.unobserve(entry.target); // Prevent future hiding
        }
      });
    },
    {
      threshold: 0.05,           // Much easier to trigger
      rootMargin: "0px 0px -20% 0px", // Makes sure animation triggers earlier
    }
  );

  targets.forEach((el) => io.observe(el));
})();
// Smooth reveal animation (FIXED & clean)
(function () {
  const reveals = document.querySelectorAll(
    ".project-card, .profile-card, .about-inner, .contact-form, .contact-card, .contact-info-card"
  );

  // Initial hidden state
  reveals.forEach(el => {
    el.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("inview");
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -80px 0px"
    }
  );

  reveals.forEach(el => observer.observe(el));
})();

// Copy contact email to clipboard for convenience
(function () {
  const copyButtons = document.querySelectorAll('.contact-copy');
  if (!copyButtons || !copyButtons.length) return;

  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const text = btn.dataset.copy;
      if (!text) return;
      navigator.clipboard.writeText(text).then(() => {
        btn.classList.add('copied');
        const old = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.textContent = old;
        }, 1400);
      }).catch(()=>{
        // fallback set temporary title
        btn.textContent = 'Copied';
        setTimeout(()=>{ btn.textContent = 'Copy'; }, 1400);
      });
    });
  });
})();

// Education timeline reveal
document.querySelectorAll('.edu-item').forEach(item => {
  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        item.classList.add('active');
      }
    },
    { threshold: 0.4 }
  ).observe(item);
});
/* ================= SKILL POPUP DATA ================= */

const skillData = {
  python: {
    title: "Python",
    desc: "Core programming language used across AI systems and backend logic.",
    items: [
      "MoodSpeak AI – text analysis & logic",
      "Fabric Defect Segmentation – image processing",
      "Mentor–Mentee Platform – backend logic"
    ]
  },
  backend: {
    title: "Backend Development",
    desc: "Building server-side logic, APIs, and workflows.",
    items: [
      "Mentor–Mentee Platform – authentication & dashboards",
      "Portfolio backend using Flask",
      "Internship exposure at Petra (product & workflow)"
    ]
  },
  frontend: {
    title: "Frontend Development",
    desc: "Designing responsive, user-friendly interfaces.",
    items: [
      "Personal Portfolio UI/UX",
      "Interactive animations & layouts",
      "Clean, accessible design focus"
    ]
  },
  ai: {
    title: "AI & NLP",
    desc: "Applying AI concepts to real-world problems.",
    items: [
      "MoodSpeak AI – emotion detection",
      "Fabric Defect Segmentation – defect identification",
      "Applied ML & NLP concepts"
    ]
  },
  database: {
    title: "Databases",
    desc: "Handling structured data efficiently.",
    items: [
      "Mentor–Mentee Platform – MySQL",
      "User data & progress tracking",
      "Basic query optimization"
    ]
  }
};

/* Popup logic */
const popup = document.getElementById("skillPopup");
const popupTitle = document.getElementById("popupTitle");
const popupDesc = document.getElementById("popupDesc");
const popupList = document.getElementById("popupList");

document.querySelectorAll(".skill-node").forEach(btn => {
  btn.addEventListener("click", () => {
    const data = skillData[btn.dataset.skill];
    popupTitle.textContent = data.title;
    popupDesc.textContent = data.desc;
    popupList.innerHTML = data.items.map(i => `<li>${i}</li>`).join("");
    popup.classList.add("active");
  });
});

document.querySelector(".popup-close").onclick = () =>
  popup.classList.remove("active");

