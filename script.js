document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation Logic ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('open');
        });
    }

    // --- Atmospheric Scroll Animations ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // --- Booking Form Logic for Cloud Entities ---
    const bookingForm = document.getElementById('cloud-booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(bookingForm);
            const cloudName = formData.get('cloud-name');
            const density = formData.get('density-level');
            const service = formData.get('service-preference');

            // Simulate server request with a "condensing" animation
            const submitBtn = bookingForm.querySelector('button');
            const originalText = submitBtn.innerText;
            submitBtn.disabled = true;
            submitBtn.innerText = 'Condensing Request...';

            setTimeout(() => {
                alert(`Welcome, ${cloudName}! Your ${density}% density has been logged. We are preparing your ${service} at 30,000 feet. Please begin drifting toward our coordinates.`);
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
                bookingForm.reset();
            }, 1500);
        });
    }

    // --- Interactive Mist Cursor Effect ---
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    let particles = [];
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    class VaporParticle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 15 + 5;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * -1.5;
            this.opacity = 0.6;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.size > 0.2) this.size -= 0.1;
            this.opacity -= 0.005;
        }

        draw() {
            ctx.fillStyle = `rgba(240, 248, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    window.addEventListener('mousemove', (e) => {
        for (let i = 0; i < 2; i++) {
            particles.push(new VaporParticle(e.clientX, e.clientY));
        }
    });

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            if (particles[i].opacity <= 0) {
                particles.splice(i, 1);
                i--;
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // --- Specialized Service Toggles (Wind/Ozone) ---
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const windStrength = card.getAttribute('data-wind-current');
            if (windStrength) {
                console.log(`Current air velocity: ${windStrength} knots`);
                // Add a subtle drift effect to the card
                card.style.transform = `translateY(-10px) translateX(${Math.random() * 10 - 5}px)`;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) translateX(0)';
        });
    });

    // --- Ozone Level Monitor (Easter Egg) ---
    const ozoneDisplay = document.createElement('div');
    ozoneDisplay.className = 'ozone-meter';
    ozoneDisplay.style.cssText = 'position: fixed; bottom: 20px; right: 20px; font-family: monospace; color: #a0d8ef; font-size: 12px;';
    document.body.appendChild(ozoneDisplay);

    setInterval(() => {
        const level = (Math.random() * (0.08 - 0.05) + 0.05).toFixed(3);
        ozoneDisplay.innerText = `STRATOSPHERIC OZONE: ${level} PPM`;
    }, 3000);
});