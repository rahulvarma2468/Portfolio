"use strict";

/* =============================================
   1. FLOATING PARTICLE CANVAS BACKGROUND
   ============================================= */
(function () {
    const canvas = document.createElement("canvas");
    canvas.id = "particle-canvas";
    document.body.insertBefore(canvas, document.body.firstChild);
    const ctx = canvas.getContext("2d");

    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    });

    const COLORS = [
        "hsla(265, 100%, 72%, ",
        "hsla(195, 100%, 62%, ",
        "hsla(230, 80%, 70%, ",
    ];

    const particles = Array.from({ length: 70 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.6 + 0.3,
        dx: (Math.random() - 0.5) * 0.35,
        dy: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.45 + 0.08,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    function draw() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach((p) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color + p.opacity + ")";
            ctx.fill();
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < 0 || p.x > W) p.dx *= -1;
            if (p.y < 0 || p.y > H) p.dy *= -1;
        });
        requestAnimationFrame(draw);
    }
    draw();
})();

/* =============================================
   2. CURSOR GLOW
   ============================================= */
(function () {
    const glow = document.createElement("div");
    glow.id = "cursor-glow";
    document.body.appendChild(glow);

    let mx = -500, my = -500;
    document.addEventListener("mousemove", (e) => {
        mx = e.clientX;
        my = e.clientY;
    });

    function animateGlow() {
        glow.style.left = mx + "px";
        glow.style.top = my + "px";
        requestAnimationFrame(animateGlow);
    }
    animateGlow();
})();

/* =============================================
   3. TYPEWRITER on Sidebar Title
   ============================================= */
(function () {
    const titleEl = document.querySelector(".title");
    if (!titleEl) return;

    const fullText = titleEl.textContent.trim();
    titleEl.textContent = "";
    titleEl.classList.add("typewriter-active");

    let i = 0;
    function type() {
        if (i < fullText.length) {
            titleEl.textContent += fullText[i++];
            setTimeout(type, 75);
        } else {
            titleEl.classList.remove("typewriter-active");
            titleEl.classList.add("typewriter-done");
        }
    }
    setTimeout(type, 800);
})();

/* =============================================
   4. SCROLL REVEAL (Intersection Observer)
   ============================================= */
(function () {
    const targets = document.querySelectorAll(
        ".timeline-item, .service-item, .skills-item, " +
        ".vibe-card, .project-item.active, .about-text p, " +
        ".contact-social-link, .contact-item"
    );

    const obs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("reveal-in");
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08 }
    );

    targets.forEach((el, i) => {
        el.classList.add("reveal-hidden");
        el.style.setProperty("--reveal-delay", `${Math.min(i * 0.06, 0.5)}s`);
        obs.observe(el);
    });
})();

/* =============================================
   5. SKILL BAR ANIMATE on Scroll
   ============================================= */
(function () {
    const fills = document.querySelectorAll(".skill-progress-fill");

    const obs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const fill = entry.target;
                    const target = fill.style.width;
                    fill.style.width = "0%";
                    requestAnimationFrame(() => {
                        setTimeout(() => {
                            fill.style.transition = "width 1.3s cubic-bezier(0.4,0,0.2,1)";
                            fill.style.width = target;
                        }, 120);
                    });
                    obs.unobserve(fill);
                }
            });
        },
        { threshold: 0.4 }
    );

    fills.forEach((f) => obs.observe(f));
})();

/* =============================================
   6. 3D CARD TILT (Vibe cards + Project cards)
   ============================================= */
(function () {
    function addTilt(selector) {
        document.querySelectorAll(selector).forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const r = card.getBoundingClientRect();
                const x = e.clientX - r.left;
                const y = e.clientY - r.top;
                const cx = r.width / 2;
                const cy = r.height / 2;
                const rotX = ((y - cy) / cy) * -7;
                const rotY = ((x - cx) / cx) * 7;
                card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-5px) scale(1.02)`;
                card.style.transition = "transform 0.08s linear";
                card.style.boxShadow = `0 20px 50px hsla(265,100%,50%,0.25), 0 0 30px hsla(265,100%,72%,0.1)`;
            });
            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
                card.style.transition = "transform 0.45s ease, box-shadow 0.45s ease";
                card.style.boxShadow = "";
            });
        });
    }

    addTilt(".vibe-card");
    addTilt(".project-item > a");
    addTilt(".service-item");
})();

/* =============================================
   7. NAVBAR PILL INDICATOR
   ============================================= */
(function () {
    const navList = document.querySelector(".navbar-list");
    if (!navList) return;

    const indicator = document.createElement("span");
    indicator.id = "nav-indicator";
    navList.appendChild(indicator);

    function moveIndicator(link) {
        const r = link.getBoundingClientRect();
        const pr = navList.getBoundingClientRect();
        indicator.style.width = r.width + "px";
        indicator.style.left = r.left - pr.left + "px";
    }

    const links = navList.querySelectorAll("[data-nav-link]");
    links.forEach((link) => {
        link.addEventListener("click", () => moveIndicator(link));
    });

    // Init on active
    const active = navList.querySelector(".active");
    if (active) moveIndicator(active);
})();

/* =============================================
   8. GLITCH FLICKER on Name (subtle, random)
   ============================================= */
(function () {
    const names = document.querySelectorAll(".name");
    names.forEach((name) => {
        setInterval(() => {
            if (Math.random() > 0.93) {
                name.classList.add("glitch");
                setTimeout(() => name.classList.remove("glitch"), 180);
            }
        }, 2500);
    });
})();

/* =============================================
   9. SECTION HEADER SHIMMER on re-enter
   ============================================= */
(function () {
    const titles = document.querySelectorAll(".article-title");
    const obs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove("shimmer-run");
                    void entry.target.offsetWidth; // reflow
                    entry.target.classList.add("shimmer-run");
                }
            });
        },
        { threshold: 0.5 }
    );
    titles.forEach((t) => obs.observe(t));
})();
