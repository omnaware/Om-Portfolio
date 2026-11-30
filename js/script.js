
// ===================================
// 1. DARK / LIGHT THEME
// ===================================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    if (isLight) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("portfolio-theme", "light");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("portfolio-theme", "dark");
    }

});


/* =====================================
   PORTFOLIO INTRO ANIMATION
===================================== */

(function () {
    const intro = document.getElementById("intro-loader");

    if (!intro) return;

    function hideIntro() {
        setTimeout(() => {
            intro.classList.add("intro-hidden");

            setTimeout(() => {
                intro.remove();
            }, 850);

        }, 1800);
    }

    if (document.readyState === "complete") {
        hideIntro();
    } else {
        window.addEventListener("load", hideIntro, { once: true });
    }
})();

// ===================================
// 2. MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const menuIcon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("show");

    const isOpen = navMenu.classList.contains("show");

    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);

});


// Close menu when clicking a link

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

        menuIcon.classList.replace("fa-xmark", "fa-bars");

    });

});


// ===================================
// 3. ACTIVE NAVIGATION LINK
// ===================================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// ===================================
// 4. CURRENT YEAR
// ===================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ===================================
// SMOOTH HERO NAME TYPING
// ===================================

const animatedGrid = document.querySelector(".animated-grid");

if (animatedGrid) {
    const columns = window.innerWidth <= 700 ? 8 : 12;
    const rows = window.innerWidth <= 700 ? 10 : 8;

    for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
            const tile = document.createElement("span");
            const tileIndex = row * columns + column;

            tile.className = "grid-tile";
            tile.style.setProperty(
                "--tile-delay",
                `${tileIndex * 55}ms`
            );
            animatedGrid.appendChild(tile);
        }
    }
}
// const typedPrefix = document.querySelector(".typed-prefix");
// const typedSurname = document.querySelector(".typed-surname");
// const typingCursor = document.querySelector(".typing-cursor");

// if (typedPrefix && typedSurname && typingCursor) {

//     const fullName = "Om Naware";

//     const prefersReducedMotion =
//         window.matchMedia("(prefers-reduced-motion: reduce)").matches;

//     if (prefersReducedMotion) {

//         typedPrefix.textContent = "Om ";
//         typedSurname.textContent = "Naware";
//         typingCursor.style.display = "none";

//     } else {

//         let index = 0;

//         function typeName() {

//             if (index <= 2) {
//                 typedPrefix.textContent = fullName.substring(0, index);
//             } else {
//                 typedPrefix.textContent = "Om ";
//                 typedSurname.textContent = fullName.substring(3, index);
//             }

//             index++;

//             if (index <= fullName.length) {
//                 setTimeout(typeName, 130);
//             } else {
//                 typingCursor.style.animation =
//                     "typing-cursor-blink 0.8s steps(1, end) infinite";
//             }
//         }

//         setTimeout(typeName, 500);
//     }
// }

// ===================================
// HERO NAME TYPEWRITER ANIMATION
// ===================================

const typedName = document.getElementById("typed-name");
const typingCursor = document.querySelector(".typing-cursor");

if (typedName && typingCursor) {

    const name = "OM NAWARE";

    let index = 0;

    typedName.textContent = "";

    function typeName() {

        if (index < name.length) {

            typedName.textContent += name.charAt(index);

            index++;

            setTimeout(typeName, 380);

        } else {

            typingCursor.style.animation =
                "typing-cursor-blink 0.8s steps(1, end) infinite";
        }
    }

    setTimeout(typeName, 300);
}
// ===================================
// HERO ROLE TYPING ANIMATION
// ===================================

const typedRole = document.getElementById("typed-role");

if (typedRole) {

    const roles = [
        "Java Full Stack Developer",
        "Backend Developer",
        "Frontend Developer",
        "Software Engineer",
        "Web Developer",
        "Android Developer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeRole() {

        const currentRole = roles[roleIndex];

        if (!deleting) {

            typedRole.textContent =
                currentRole.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentRole.length) {
                deleting = true;
                setTimeout(typeRole, 1600);
                return;
            }

        } else {

            typedRole.textContent =
                currentRole.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(typeRole, deleting ? 45 : 100);
    }

    typeRole();
}

// ===================================
// 6. CONTACT FORM
// ===================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all fields.");
            return;
        }

        const subject = encodeURIComponent(
            "Portfolio Contact from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        // Open Gmail Compose

        const gmailURL =
            "https://mail.google.com/mail/?view=cm&fs=1" +
            "&to=omnaware8@gmail.com" +
            "&su=" + subject +
            "&body=" + body;

        window.location.href = gmailURL;

    });

}

console.log("Om Naware Portfolio Loaded Successfully!");

// ===================================
// BACK TO TOP BUTTON
// ===================================

const backToTop = document.getElementById("back-to-top");

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
// ===================================
// 7. CURSOR REACTIVE PARTICLE FIELD
// ===================================

function initCursorParticleField() {
    const canvas = document.getElementById("cursor-particle-field");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

            const DARK_PALETTE = [
            [59, 130, 246],   // Electric Blue
            [168, 85, 247],   // Vibrant Purple
            [236, 72, 153],   // Pink
            [34, 211, 238]    // Cyan
        ];

        const LIGHT_PALETTE = [
            [37, 99, 235],    // Deep Blue
            [124, 58, 237],   // Deep Purple
            [219, 39, 119],   // Deep Pink
            [8, 145, 178]     // Deep Cyan
        ];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    let isLightTheme = document.body.classList.contains("light-theme");

    const pointer = {
        targetX: -9999,
        targetY: -9999,
        x: -9999,
        y: -9999,
        vx: 0,
        vy: 0,
        active: false,
        energy: 0
    };

    const clamp = (value, min, max) =>
        Math.max(min, Math.min(max, value));

    const lerp = (start, end, amount) =>
        start + (end - start) * amount;

    function sampleColor(palette, phase, mixAmount) {
        const len = palette.length;
        const wrapped = ((phase % len) + len) % len;
        const idxA = Math.floor(wrapped);
        const idxB = (idxA + 1) % len;
        const t = wrapped - idxA;

        const cA = palette[idxA];
        const cB = palette[idxB];

        const neutral = isLightTheme
            ? [100, 116, 139]
            : [148, 163, 184];

        const vibrantR = lerp(cA[0], cB[0], t);
        const vibrantG = lerp(cA[1], cB[1], t);
        const vibrantB = lerp(cA[2], cB[2], t);

        const r = Math.round(lerp(neutral[0], vibrantR, mixAmount));
        const g = Math.round(lerp(neutral[1], vibrantG, mixAmount));
        const b = Math.round(lerp(neutral[2], vibrantB, mixAmount));

        return `${r}, ${g}, ${b}`;
    }

    function buildParticles() {
        particles = [];

        const area = width * height;
        const spacing = clamp(
            Math.round(Math.sqrt(area / 550)),
            50,
            60
        );

        const cols = Math.ceil(width / spacing) + 1;
        const rows = Math.ceil(height / spacing) + 1;

        for (let row = 0; row < rows; row += 1) {
            for (let col = 0; col < cols; col += 1) {
                const jitterX = (Math.random() - 0.5) * spacing * 0.72;
                const jitterY = (Math.random() - 0.5) * spacing * 0.72;

                const homeX = col * spacing + spacing * 0.5 + jitterX;
                const homeY = row * spacing + spacing * 0.5 + jitterY;

                particles.push({
                    homeX,
                    homeY,
                    x: homeX,
                    y: homeY,
                    vx: 0,
                    vy: 0,
                    seed: Math.random() * Math.PI * 2,
                    sizeScale: 0.75 + Math.random() * 0.55,
                    energy: 0,
                    angle: Math.random() * Math.PI * 2
                });
            }
        }
    }

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;

        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        buildParticles();
    }

    function drawParticle(p, time) {
        const palette = isLightTheme
            ? LIGHT_PALETTE
            : DARK_PALETTE;

        const colorPhase =
            p.homeX * 0.0046 +
            p.homeY * 0.0038 +
            Math.sin(p.angle) * 0.6 +
            p.seed * 0.16 +
            time * 0.25;

            const colorMix = clamp(
        0.65 + Math.pow(p.energy, 0.55) * 0.35,
        0,
        1
    );

        const rgb = sampleColor(palette, colorPhase, colorMix);

        // Bright blinking effect
        const blink = 0.5 + 0.5 *
            Math.sin(time * 2.5 + p.seed * 3);

        const baseAlpha = isLightTheme ? 0.12 : 0.10;

        const alpha = clamp(
            baseAlpha +
            blink * 0.35 +
            Math.pow(p.energy, 0.7) * 0.82,
            0.08,
            1
        );

        // Smaller particle dots
        const dashLength =
            0.3 + p.energy * (6 + p.sizeScale * 3);

        const lineWidth = 0.8 + p.energy * 1.2;

        ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";

        const halfLen = dashLength * 0.5;
        const cos = Math.cos(p.angle);
        const sin = Math.sin(p.angle);

        ctx.beginPath();

        ctx.moveTo(
            p.x - cos * halfLen,
            p.y - sin * halfLen
        );

        ctx.lineTo(
            p.x + cos * halfLen,
            p.y + sin * halfLen
        );

        ctx.stroke();
    }

    function animate(now) {
        const time = now * 0.001;

        ctx.clearRect(0, 0, width, height);

        if (pointer.active) {
            const nextX = lerp(pointer.x, pointer.targetX, 0.24);
            const nextY = lerp(pointer.y, pointer.targetY, 0.24);

            pointer.vx = nextX - pointer.x;
            pointer.vy = nextY - pointer.y;

            pointer.x = nextX;
            pointer.y = nextY;

            const speed = Math.hypot(pointer.vx, pointer.vy);

            const targetEnergy = clamp(
                0.42 + speed * 0.055,
                0.42,
                1
            );

            pointer.energy = lerp(
                pointer.energy,
                targetEnergy,
                speed > 0.4 ? 0.28 : 0.05
            );

            // Cursor glow
            ctx.beginPath();

            ctx.arc(
                pointer.x,
                pointer.y,
                20,
                0,
                Math.PI * 2
            );

                 ctx.fillStyle = `rgba(
    ${isLightTheme ? "147, 197, 253" : "59, 130, 246"},
    ${pointer.energy.toFixed(3)}
)`;


                ctx.shadowBlur = 15;
    ctx.shadowColor = isLightTheme
        ? "rgba(147, 197, 253, 0.5)"
        : "rgba(59, 130, 246, 0.5)";

        ctx.beginPath();
    ctx.arc(pointer.x, pointer.y, 20, 0, Math.PI * 2);
    ctx.fill();

    /* Small white center point */
            ctx.shadowBlur = 0;
            ctx.fillStyle = "ghostwhite";
            // ctx.shadowColor = "transparent";
            ctx.opacity = 1;
            ctx.beginPath();
            ctx.arc(pointer.x, pointer.y, 4, 0, Math.PI * 3);
            ctx.fill();
                ctx.fill();

            ctx.shadowBlur = 0;
        } else {
            pointer.vx *= 0.9;
            pointer.vy *= 0.9;
            pointer.energy *= 0.955;
        }

        const outerRadius = clamp(
            Math.min(width, height) * 0.50,
            760,
            900
        );

        const innerEye = 10;

        for (let i = 0; i < particles.length; i += 1) {
            const p = particles[i];

            // Organic ambient movement
            const driftScale = reducedMotionQuery.matches ? 0 : 2.2;

            const driftX =
                Math.sin(time * 0.65 + p.seed) * driftScale;

            const driftY =
                Math.cos(time * 0.55 + p.seed * 1.3) * driftScale;

            const anchorX = p.homeX + driftX;
            const anchorY = p.homeY + driftY;

            let targetEnergy = 0;

            let targetAngle =
                Math.sin(p.homeX * 0.006 + time * 0.6) * 0.7 +
                Math.cos(p.homeY * 0.006 - time * 0.5) * 0.7;

            if (pointer.energy > 0.01) {
                const dx = p.x - pointer.x;
                const dy = p.y - pointer.y;

                const dist = Math.hypot(dx, dy);

                if (dist < outerRadius && dist > 0.001) {
                    const normDist = dist / outerRadius;

                    const falloff = Math.pow(
                        1 - normDist,
                        1.35
                    );

                    // Soft ring clearing
                    const eyeAttenuation = dist < innerEye
                        ? 0.35 + 0.65 * (dist / innerEye)
                        : 1;

                    targetEnergy = clamp(
                        falloff *
                        eyeAttenuation *
                        pointer.energy *
                        1.25,
                        0,
                        1
                    );

                    const nx = dx / dist;
                    const ny = dy / dist;

                    // Double magnetic push
                    const pushForce =
                        (1 - normDist) *
                        (1.5 + pointer.energy * 2.4) *
                        2;

                    p.vx +=
                        nx * pushForce +
                        pointer.vx * falloff * 0.08;

                    p.vy +=
                        ny * pushForce +
                        pointer.vy * falloff * 0.08;

                    // Radial direction and organic flow
                    const radialAngle = Math.atan2(dy, dx);

                    const flowOffset =
                        Math.sin(
                            p.homeX * 0.009 + time * 0.9
                        ) * 3.50 +
                        Math.cos(
                            p.homeY * 0.009 - time * 0.75
                        ) * 3.45;

                    targetAngle = radialAngle + flowOffset;
                }
            }

            // Spring back to anchor
            p.vx += (anchorX - p.x) * 0.075;
            p.vy += (anchorY - p.y) * 0.075;

            p.vx *= 0.82;
            p.vy *= 0.82;

            p.x += p.vx;
            p.y += p.vy;

            p.energy = lerp(
                p.energy,
                targetEnergy,
                targetEnergy > p.energy ? 0.26 : 0.045
            );

            // Smooth angle interpolation
            let angleDiff = targetAngle - p.angle;

            while (angleDiff > Math.PI) {
                angleDiff -= Math.PI * 2;
            }

            while (angleDiff < -Math.PI) {
                angleDiff += Math.PI * 2;
            }

            p.angle += angleDiff * 0.18;

            drawParticle(p, time);
        }

        rafId = window.requestAnimationFrame(animate);
    }

    function startLoop() {
        if (rafId !== null || document.hidden) return;

        rafId = window.requestAnimationFrame(animate);
    }

    function stopLoop() {
        if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

 const handlePointerMove = (clientX, clientY) => {

    const profileImage = document.querySelector(".profile-img");
    // const profileImage = document.querySelector(".profile-image-wrapper");

    if (profileImage) {
        const rect = profileImage.getBoundingClientRect();

        const isOverImage =
            clientX >= rect.left &&
            clientX <= rect.right &&
            clientY >= rect.top &&
            clientY <= rect.bottom;

        if (isOverImage) {
            pointer.active = false;
            pointer.energy = 0;
            return;
        }
    }

    if (!pointer.active) {
        pointer.x = clientX;
        pointer.y = clientY;
    }

    pointer.targetX = clientX;
    pointer.targetY = clientY;
    pointer.active = true;
};

    if (window.PointerEvent) {
        window.addEventListener("pointermove", (event) => {
            if (event.pointerType === "touch") return;

            handlePointerMove(
                event.clientX,
                event.clientY
            );
        }, { passive: true });
    }

    if (finePointerQuery.matches || !window.PointerEvent) {
        window.addEventListener("mousemove", (event) => {
            handlePointerMove(
                event.clientX,
                event.clientY
            );
        }, { passive: true });
    }

    document.addEventListener("mouseleave", () => {
        pointer.active = false;
    });

    window.addEventListener("blur", () => {
        pointer.active = false;
    });

    const themeObserver = new MutationObserver(() => {
        isLightTheme = document.body.classList.contains("light-theme");
    });

    themeObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"]
    });

    let resizeTimer = null;

    window.addEventListener("resize", () => {
        window.clearTimeout(resizeTimer);

        resizeTimer = window.setTimeout(
            resizeCanvas,
            120
        );
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopLoop();
        } else {
            startLoop();
        }
    });

    resizeCanvas();
    startLoop();
}

initCursorParticleField();

