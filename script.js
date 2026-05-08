// 1. Invite Button Flow (The requested "Infinite/Perfect Invite Fix")
const joinBtn = document.getElementById('join-server-btn');
const overlay = document.getElementById('invite-overlay');
const progressBar = document.getElementById('progress-bar');
const statusText = document.getElementById('status-text');

if (joinBtn) {
    joinBtn.addEventListener('click', () => {
        // Show the overlay animation while browser opens the link natively
        overlay.classList.remove('hidden');
        
        // Sequence of connecting events
        setTimeout(() => {
            progressBar.style.width = '30%';
            statusText.innerText = 'Creating Secure Connection...';
        }, 500);

        setTimeout(() => {
            progressBar.style.width = '70%';
            statusText.innerText = 'Retrieving Server Data...';
        }, 1500);

        setTimeout(() => {
            progressBar.style.width = '100%';
            statusText.innerText = 'Redirecting to Discord...';
        }, 2500);

        setTimeout(() => {
            // Hide overlay after redirection
            overlay.classList.add('hidden');
            progressBar.style.width = '0%';
            statusText.innerText = 'جارٍ المصادقة مع ديسكورد...';
        }, 3200);
    });
}

// 2. Ripple Effect on Click
document.addEventListener('click', function (e) {
    // Only apply to background clicks
    if(e.target.tagName === 'A' || e.target.closest('a')) return;
    
    const ripple = document.createElement('div');
    ripple.classList.add('ripple');
    ripple.style.left = \`\${e.clientX - 50}px\`;
    ripple.style.top = \`\${e.clientY - 50}px\`;
    ripple.style.width = '100px';
    ripple.style.height = '100px';
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
});

// 3. Scroll Reveal Animation using Intersection Observer
const reveals = document.querySelectorAll('.reveal');
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

reveals.forEach(reveal => {
    revealObserver.observe(reveal);
});
// Activate hero immediately
setTimeout(() => {
    document.querySelector('.hero').classList.add('active');
}, 100);

// 4. Advanced 3D tilt effect for game cards
const cards = document.querySelectorAll('.game-card, .feature-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;
        
        card.style.transform = \`perspective(1000px) rotateX(\${rotateX}deg) rotateY(\${rotateY}deg) scale3d(1.05, 1.05, 1.05)\`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.5s ease';
    });
    
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
    });
});

// 5. Cursor glow trailer
const cursorGlow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// 6. Create flying particles
const particlesContainer = document.getElementById('particles-container');
const particleCount = 60;
for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const size = Math.random() * 6 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 10 + 5;
    const delay = Math.random() * 5;
    
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = left + 'vw';
    particle.style.animationDuration = duration + 's';
    particle.style.animationDelay = delay + 's';
    
    if (Math.random() > 0.5) {
        particle.style.background = 'var(--secondary)';
        particle.style.boxShadow = '0 0 10px var(--secondary), 0 0 20px var(--secondary)';
    }
    particlesContainer.appendChild(particle);
}

// 7. Create background floating cyber shapes
const shapesContainer = document.getElementById('shapes-container');
for (let i = 0; i < 15; i++) {
    const shape = document.createElement('div');
    shape.classList.add('cyber-shape');
    
    const size = Math.random() * 100 + 50;
    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 10;
    
    shape.style.width = size + 'px';
    shape.style.height = size + 'px';
    shape.style.left = left + 'vw';
    shape.style.animationDuration = duration + 's';
    shape.style.animationDelay = delay + 's';
    // Make them circles or squares randomly
    shape.style.borderRadius = Math.random() > 0.5 ? '50%' : '10%';
    
    shapesContainer.appendChild(shape);
}
