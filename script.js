document.addEventListener('DOMContentLoaded', () => {
    const backToTop = document.getElementById('backToTop');
    const floatingNav = document.getElementById('floatingNav');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
            floatingNav.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
            floatingNav.classList.remove('visible');
        }
        updateActiveNavDot();
    });

    function updateActiveNavDot() {
        const sections = ['section1', 'section2', 'section3', 'section4'];
        const dots = document.querySelectorAll('.nav-dot');
        const scrollPos = window.scrollY + window.innerHeight / 3;
        sections.forEach((id, index) => {
            const section = document.getElementById(id);
            if (section) {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;
                if (scrollPos >= top && scrollPos < bottom) {
                    dots.forEach(d => d.classList.remove('active'));
                    if (dots[index]) dots[index].classList.add('active');
                }
            }
        });
    }

    // Scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll(
        '.tier-card, .rule-item, .spec-item, .req-card, .data-table-wrapper, .branch-result, .ui-spec-block, .page-structure'
    ).forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `all 0.5s ease-out ${i % 4 * 0.08}s`;
        observer.observe(el);
    });

    // Hero particles
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for (let i = 0; i < 30; i++) {
            const p = document.createElement('div');
            const size = Math.random() * 3 + 1;
            p.style.cssText = `
                position:absolute; width:${size}px; height:${size}px;
                left:${Math.random()*100}%; top:${Math.random()*100}%;
                background:rgba(129,140,248,${Math.random()*0.35+0.1});
                border-radius:50%; pointer-events:none;
                animation: particleFloat ${Math.random()*12+8}s ease-in-out ${Math.random()*4}s infinite;
            `;
            particlesContainer.appendChild(p);
        }
        const style = document.createElement('style');
        style.textContent = `@keyframes particleFloat {
            0%,100%{transform:translate(0,0);opacity:0.3}
            50%{transform:translate(${Math.random()*40-20}px,${Math.random()*-30-10}px);opacity:0.6}
        }`;
        document.head.appendChild(style);
    }

    // Progress bar animation
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target.querySelector('.mock-progress-fill');
                if (fill) {
                    const w = fill.style.width;
                    fill.style.width = '0%';
                    setTimeout(() => { fill.style.width = w; }, 200);
                }
            }
        });
    }, { threshold: 0.3 });
    document.querySelectorAll('.mock-progress').forEach(el => progressObserver.observe(el));
});
