// Navbar scroll effect
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Stats Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// Intersection Observer for Stats
const statsSection = document.getElementById('stats');
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounters();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

observer.observe(statsSection);

// Modal Logic
const modal = document.getElementById('enroll-modal');
const openModalBtns = document.querySelectorAll('a[href="#contact"], .btn-primary');
const closeModalBtn = document.querySelector('.close-modal');

const toggleModal = (show = true) => {
    if (show) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
};

openModalBtns.forEach(btn => {
    if (btn.innerText.toLowerCase().includes('enroll') || btn.getAttribute('href') === '#contact') {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleModal(true);
        });
    }
});

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => toggleModal(false));
}

window.addEventListener('click', (e) => {
    if (e.target === modal) toggleModal(false);
});

// Enrollment Form Submission
const enrollForm = document.getElementById('enroll-form');
if (enrollForm) {
    enrollForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = enrollForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'Transmitting Data...';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerText = 'Application Received!';
            btn.style.background = 'linear-gradient(135deg, #00ff88, #00f2ff)';
            enrollForm.reset();
            
            setTimeout(() => {
                toggleModal(false);
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '';
                    btn.style.opacity = '1';
                    btn.disabled = false;
                }, 500);
            }, 2000);
        }, 1500);
    });
}

// Subtle parallax for hero background
window.addEventListener('scroll', () => {
    const heroBg = document.querySelector('.hero-video-bg');
    if (heroBg) {
        const scrollPos = window.scrollY;
        heroBg.style.transform = `translateY(${scrollPos * 0.4}px)`;
    }
});
