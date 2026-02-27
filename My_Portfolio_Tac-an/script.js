function exploreMore() {
    // Navigate to the Explore project folder (opens in same tab)
    window.location.href = "4/Explore_TAC-AN/index.html";
}

function openLab(labName) {
    if (labName === "Lab 1") {
        window.location.href = "1/IT223_TAC-AN/index.html";
    } else if (labName === "Lab 2") {
        window.location.href = "2/PROFILE-CARD_TAC-AN/index.html";
    } else if (labName === "Lab 3") {
        window.location.href = "3/To do listlab.TAC_AN_2C/index.html";
    }
}

// UI helpers for theme toggle, mobile menu, and scroll reveal

document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-button');
    const navMenu = document.getElementById('nav-menu');
    menuBtn && menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });

    const themeToggle = document.getElementById('theme-toggle');
    const root = document.documentElement;
    const saved = localStorage.getItem('theme');
    if (saved) {
        root.setAttribute('data-theme', saved);
    }
    updateToggleIcon();

    themeToggle && themeToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateToggleIcon();
    });

    function updateToggleIcon() {
        if (!themeToggle) return;
        themeToggle.textContent = root.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
    }

    // lazy reveal sections
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.id === 'skills') {
                    // animate each bar according to data-level
                    entry.target.querySelectorAll('.skill-level').forEach(el => {
                        const pct = el.getAttribute('data-level');
                        if (pct) el.style.width = pct + '%';
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(s => observer.observe(s));

    // scroll spy / highlight nav link
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav.nav-menu a');
    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            const id = e.target.getAttribute('id');
            const link = document.querySelector(`nav.nav-menu a[href="#${id}"]`);
            if (e.isIntersecting) {
                navLinks.forEach(l=>l.classList.remove('active'));
                link && link.classList.add('active');
            }
        });
    }, { threshold: 0.6 });
    sections.forEach(s=>spyObserver.observe(s));

    // back to top button
    const backBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (backBtn) {
            if (window.scrollY > 300) backBtn.style.display='block';
            else backBtn.style.display='none';
        }
    });
    backBtn && backBtn.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

    // typing animation for subtitle
    const subtitleEl = document.getElementById('typed-subtitle');
    const fullText = "BSIT Student & Web Enthusiast";
    let idx = 0;
    function type() {
        if (subtitleEl && idx <= fullText.length) {
            subtitleEl.textContent = fullText.slice(0, idx++);
            setTimeout(type, 100);
        }
    }
    type();

    // contact form
    const contactForm = document.getElementById('contact-form');
    contactForm && contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message, ' + contactForm.name.value + '!');
        contactForm.reset();
    });

    // close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
        });
    });
});
