/* ==================================================
   Fixed Joints Website — Advanced JavaScript
   ================================================== */

/* --------------------------------------------------
   1. Animated mesh background (Canvas)
   -------------------------------------------------- */
const canvas = document.getElementById('bgCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 70;
    const MAX_DIST = 140;

    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.r = Math.random() * 1.6 + 0.6;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(124, 92, 255, 0.7)';
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Connect nearby particles with lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const d  = Math.sqrt(dx * dx + dy * dy);
                if (d < MAX_DIST) {
                    const opacity = 1 - d / MAX_DIST;
                    ctx.strokeStyle = `rgba(95, 168, 255, ${opacity * 0.35})`;
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();
}

/* --------------------------------------------------
   2. Reveal-on-scroll animation
   -------------------------------------------------- */
const revealTargets = document.querySelectorAll('.section, .meta-card, .role-card, .example-card, .function-card, .clin-card, .vn-card, .t-item');
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

revealTargets.forEach(el => io.observe(el));

/* --------------------------------------------------
   3. Scroll progress bar
   -------------------------------------------------- */
const progressFill = document.getElementById('progressFill');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressFill) progressFill.style.width = progress + '%';
});

/* --------------------------------------------------
   4. Diagram view switcher (Suture / Syndesmosis / Gomphosis)
   -------------------------------------------------- */
const dTabs = document.querySelectorAll('.d-tab');
const viewIds = ['suture', 'syndesmosis', 'gomphosis'];
const viewEls = viewIds.map(id => document.getElementById('view-' + id));

dTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        dTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        viewEls.forEach(v => { if (v) v.style.display = 'none'; });
        const show = document.getElementById('view-' + target);
        if (show) show.style.display = '';

        // Update tip text
        const tip = document.getElementById('diagramTip');
        if (tip) {
            const tips = {
                suture:        '🧠 Sutures — zig-zag seams in the skull',
                syndesmosis:   '🦵 Syndesmosis — fibrous cord between tibia & fibula',
                gomphosis:     '🦷 Gomphosis — peg-and-socket for teeth'
            };
            tip.textContent = tips[target] || tip.textContent;
        }
    });
});

/* --------------------------------------------------
   5. Diagram tip buttons
   -------------------------------------------------- */
const diagramTip = document.getElementById('diagramTip');
const tipBtns = document.querySelectorAll('.tip-btn');
tipBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tipBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const info = btn.dataset.info;
        if (diagramTip) {
            diagramTip.textContent = 'ℹ ' + info;
            diagramTip.style.background = 'linear-gradient(90deg, rgba(255,209,102,0.7), rgba(255,107,107,0.5))';
            diagramTip.style.color = '#fff';
        }
    });
});

/* --------------------------------------------------
   6. Skull stability test demo
   -------------------------------------------------- */
const pushBtn     = document.getElementById('pushBtn');
const resetBtn    = document.getElementById('resetBtn');
const pushingHand = document.getElementById('pushingHand');
const forceArrows = document.getElementById('forceArrows');
const stabBadge   = document.getElementById('stabilityBadge');
const skullSuture = document.getElementById('skullSuture');
const stabValue   = document.getElementById('stabValue');
const stabFill    = document.getElementById('stabFill');

let isPushing = false;

function pushSkull() {
    if (!pushingHand) return;
    isPushing = true;
    pushingHand.style.opacity = '1';
    forceArrows.style.opacity = '1';
    stabBadge.style.opacity = '1';
    if (skullSuture) skullSuture.setAttribute('stroke', '#ff6b6b');
    if (stabValue)   stabValue.textContent = '0 mm';
    if (stabFill)    stabFill.style.width = '0%';
    if (pushBtn)     pushBtn.textContent = 'Push harder 💥';

    // Force-pushes scale up the hand
    pushingHand.style.transform = 'translateX(40px) scale(1.2)';
    pushingHand.style.transformOrigin = 'center';
    setTimeout(() => {
        pushingHand.style.transform = 'translateX(0) scale(1)';
    }, 300);
}

function resetSkull() {
    if (!pushingHand) return;
    isPushing = false;
    pushingHand.style.opacity = '0';
    forceArrows.style.opacity = '0';
    stabBadge.style.opacity = '0';
    if (skullSuture) skullSuture.setAttribute('stroke', '#7a2d2d');
    if (stabValue)   stabValue.textContent = '0 mm';
    if (stabFill)    stabFill.style.width = '0%';
    if (pushBtn)     pushBtn.textContent = 'Push the skull 💪';
}

if (pushBtn)  pushBtn.addEventListener('click', () => isPushing ? resetSkull() : pushSkull());
if (resetBtn) resetBtn.addEventListener('click', resetSkull);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
    if (e.key === 'p' || e.key === 'P') pushSkull();
    if (e.key === 'r' || e.key === 'R') resetSkull();
});

/* --------------------------------------------------
   7. Class question — interactive answers
   -------------------------------------------------- */
const classAnswer  = document.getElementById('classAnswer');
const submitAnswer = document.getElementById('submitAnswer');
const responseList = document.getElementById('responseList');

if (submitAnswer && classAnswer) {
    submitAnswer.addEventListener('click', () => {
        const text = classAnswer.value.trim();
        if (!text) {
            classAnswer.style.borderColor = '#ff6b6b';
            classAnswer.placeholder = 'Please type an answer first!';
            setTimeout(() => {
                classAnswer.style.borderColor = '';
                classAnswer.placeholder = 'Type your thoughts here...';
            }, 1500);
            return;
        }
        const li = document.createElement('li');
        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
        li.innerHTML = `<strong>${time}</strong> — ${escapeHTML(text)}`;
        responseList.prepend(li);
        classAnswer.value = '';

        submitAnswer.style.transform = 'scale(0.95)';
        setTimeout(() => submitAnswer.style.transform = '', 150);
    });
}

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, m => ({
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    }[m]));
}

/* --------------------------------------------------
   8. Smooth scroll for any in-page anchor
   -------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* --------------------------------------------------
   9. Section nav indicator
   -------------------------------------------------- */
const sections = ['explanation', 'diagram', 'movement', 'question', 'function', 'muscles', 'vessels', 'clinical', 'embryology'];
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) current = id;
    });
    document.querySelectorAll('[data-section]').forEach(b => {
        b.classList.toggle('active', b.dataset.section === current);
    });
});

/* --------------------------------------------------
   10. Muscle/Type tabs (Three types switcher)
   -------------------------------------------------- */
const muscleTabs = document.querySelectorAll('.m-tab');
const musclePanels = document.querySelectorAll('.m-panel');

muscleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        muscleTabs.forEach(t => t.classList.remove('active'));
        musclePanels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const panel = document.getElementById('panel-' + target);
        if (panel) panel.classList.add('active');
    });
});

/* --------------------------------------------------
   11. Console greeting
   -------------------------------------------------- */
console.log(
    '%c🦴 Group 4 — Fixed Joints Presentation',
    'color: #7c5cff; font-size: 20px; font-weight: bold;'
);
console.log(
    '%cBuilt with pure HTML, CSS & JavaScript. No frameworks.',
    'color: #5fa8ff; font-style: italic;'
);