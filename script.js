/* ============================================================
   PARTICLE CANVAS BACKGROUND
============================================================ */
const canvas = document.getElementById("particles-canvas");
const ctx    = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const particles = [];
for (let i = 0; i < 70; i++) {
  particles.push({
    x:     Math.random() * canvas.width,
    y:     Math.random() * canvas.height,
    r:     Math.random() * 1.5 + 0.4,
    dx:    (Math.random() - 0.5) * 0.35,
    dy:    (Math.random() - 0.5) * 0.35,
    alpha: Math.random() * 0.45 + 0.1,
    color: Math.random() > 0.5 ? "249,115,22" : "251,191,36"
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
    ctx.fill();
  });
  // draw connecting lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 110) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(249,115,22,${0.05 * (1 - dist / 110)})`;
        ctx.lineWidth   = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

/* ============================================================
   NAVBAR — scroll shrink + active link
============================================================ */
const header   = document.querySelector("header");
const navLinks = document.querySelectorAll("header nav a");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);

  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 160) {
      current = sec.getAttribute("id");
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
});

/* ============================================================
   HAMBURGER MENU
============================================================ */
const hamburger = document.createElement("div");
hamburger.classList.add("hamburger");
hamburger.innerHTML = "<span></span><span></span><span></span>";
header.appendChild(hamburger);

const nav = document.querySelector("header nav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    hamburger.classList.remove("open");
    nav.classList.remove("open");
  });
});

/* ============================================================
   TYPING ANIMATION
============================================================ */
const roles   = ["Backend Developer", "Java Developer", "Spring Boot Developer", "Full Stack Learner"];
const titleEl = document.querySelector(".home-content h2");

// build: <span id="typed-text"></span><span class="cursor-blink"></span>
const typedSpan  = document.createElement("span");
const cursorSpan = document.createElement("span");
cursorSpan.classList.add("cursor-blink");
titleEl.textContent = "";
titleEl.appendChild(typedSpan);
titleEl.appendChild(cursorSpan);

let rIdx = 0, cIdx = 0, deleting = false;

function typeWriter() {
  const current = roles[rIdx];
  typedSpan.textContent = deleting ? current.slice(0, cIdx--) : current.slice(0, cIdx++);

  let delay = deleting ? 50 : 95;

  if (!deleting && cIdx > current.length) {
    delay = 1600; deleting = true;
  } else if (deleting && cIdx < 0) {
    deleting = false; cIdx = 0;
    rIdx = (rIdx + 1) % roles.length;
    delay = 400;
  }
  setTimeout(typeWriter, delay);
}
typeWriter();

/* ============================================================
   SCROLL REVEAL
============================================================ */
const revealEls = document.querySelectorAll(
  ".skill-card, .project-card, .timeline-item, .about-card, .education-card"
);

const revealObs = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("visible"), i * 70);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObs.observe(el));

/* ============================================================
   SKILL BARS
============================================================ */
const barObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target.querySelector(".skill-bar");
      if (bar) bar.style.width = bar.dataset.width + "%";
      barObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll(".skill-card").forEach(c => barObs.observe(c));

/* ============================================================
   ANIMATED COUNTERS
============================================================ */
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseFloat(el.dataset.target);
    const dec    = !Number.isInteger(target);
    let   cur    = 0;
    const step   = target / 50;
    const timer  = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(timer); }
      el.textContent = dec ? cur.toFixed(1) : Math.floor(cur);
    }, 28);
    counterObs.unobserve(el);
  });
}, { threshold: 0.6 });

document.querySelectorAll(".stat-num").forEach(el => counterObs.observe(el));

/* ============================================================
   SCROLL-TO-TOP
============================================================ */
const topBtn = document.createElement("button");
topBtn.id = "topBtn";
topBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
topBtn.setAttribute("aria-label", "Scroll to top");
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 500);
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ============================================================
   CONTACT FORM FEEDBACK
============================================================ */
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const btn = form.querySelector(".btn");
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>&nbsp;Sending...';
    btn.disabled  = true;
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i>&nbsp;Message Sent!';
      form.reset();
      setTimeout(() => {
        btn.innerHTML = "Send Message";
        btn.disabled  = false;
      }, 3000);
    }, 1500);
  });
}
