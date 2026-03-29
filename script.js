// Enhanced features for hackathon
let musicEnabled = false;
let particlesEnabled = true;
let funFacts = [
    "A day on Venus is longer than its year!",
    "Jupiter has 95 moons, more than any other planet.",
    "The Sun contains 99.86% of the mass in the solar system.",
    "Saturn's rings are made mostly of ice and rock.",
    "Mars has the largest volcano in the solar system, Olympus Mons.",
    "The Moon is slowly moving away from Earth at about 3.8 cm per year.",
    "Earth is the only planet not named after a god.",
    "Jupiter's Great Red Spot is a storm larger than Earth."
];

// Loading screen
window.addEventListener('load', function() {
    setTimeout(() => {
        document.getElementById('loading-screen').style.display = 'none';
    }, 3000);
});

// Music toggle
document.getElementById('music-toggle').addEventListener('click', function() {
    const audio = document.getElementById('bg-music');
    if (musicEnabled) {
        audio.pause();
        this.textContent = '🎵';
        this.setAttribute('aria-label', 'Play background music');
    } else {
        audio.play().catch(e => console.log('Audio play failed:', e));
        this.textContent = '🔊';
        this.setAttribute('aria-label', 'Pause background music');
    }
    musicEnabled = !musicEnabled;
});

// Particles toggle
document.getElementById('particles-toggle').addEventListener('click', function() {
    const stars = document.getElementById('stars');
    if (particlesEnabled) {
        stars.style.display = 'none';
        this.textContent = '✨';
        this.setAttribute('aria-label', 'Enable particle effects');
    } else {
        stars.style.display = 'block';
        this.textContent = '🌟';
        this.setAttribute('aria-label', 'Disable particle effects');
    }
    particlesEnabled = !particlesEnabled;
});

// Social sharing functions
function shareOnTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent("Embark on an epic journey through space! 🚀 Explore planets and cosmic wonders.");
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
}

function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
}

function shareOnLinkedIn() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent("Journey Through Space");
    const summary = encodeURIComponent("An interactive journey through our solar system with stunning visuals and cosmic discoveries.");
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}&title=${title}&summary=${summary}`, '_blank');
}

// Fun fact system
function showFunFact() {
    const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
    document.getElementById('fun-fact-text').textContent = randomFact;
    document.getElementById('fun-fact').style.display = 'block';
    setTimeout(closeFunFact, 5000); // Auto close after 5 seconds
}

function closeFunFact() {
    document.getElementById('fun-fact').style.display = 'none';
}

// Show fun fact on section hover
document.querySelectorAll('.section').forEach(section => {
    section.addEventListener('mouseenter', () => {
        if (Math.random() < 0.3) { // 30% chance to show fun fact
            showFunFact();
        }
    });
});

// Enhanced starfield with moving particles
function createEnhancedStars() {
    const starsContainer = document.createElement('div');
    starsContainer.id = 'stars';
    document.body.appendChild(starsContainer);

    const numberOfStars = window.innerWidth < 768 ? 50 : 100;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 2 + 's';
        star.style.animationDuration = (2 + Math.random() * 3) + 's';
        starsContainer.appendChild(star);
    }

    // Add shooting stars occasionally
    setInterval(() => {
        if (particlesEnabled && Math.random() < 0.1) {
            createShootingStar();
        }
    }, 3000);
}

function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 50 + '%';
    document.getElementById('stars').appendChild(star);
    setTimeout(() => star.remove(), 2000);
}

// Add shooting star CSS dynamically
const shootingStarStyle = document.createElement('style');
shootingStarStyle.textContent = `
    .shooting-star {
        position: absolute;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
        animation: shooting 2s linear;
    }
    @keyframes shooting {
        0% { transform: translateX(0) translateY(0); opacity: 1; }
        100% { transform: translateX(200px) translateY(200px); opacity: 0; }
    }
`;
document.head.appendChild(shootingStarStyle);

// Scroll animations and progress bar
window.addEventListener("scroll", function(){
    let sections = document.querySelectorAll(".section");
    sections.forEach(function(sec){
        let position = sec.getBoundingClientRect().top;
        let screenPosition = window.innerHeight / 1.3;
        if(position < screenPosition){
            sec.classList.add("show");
        }
    });

    // Parallax effect
    let scrollPosition = window.pageYOffset;
    document.querySelector('.hero').style.backgroundPositionY = scrollPosition * 0.5 + 'px';

    // Progress bar
    let scrollTop = window.pageYOffset;
    let docHeight = document.body.offsetHeight - window.innerHeight;
    let scrollPercent = (scrollTop / docHeight) * 100;
    document.getElementById('progress-bar').style.width = scrollPercent + '%';

    // Move spaceship
    let spaceship = document.getElementById('spaceship');
    let spaceshipPosition = 50 - (scrollPercent * 0.8); // Move from 50% to -30%
    spaceship.style.top = spaceshipPosition + '%';
});

// Smooth scrolling for nav links
document.querySelectorAll('.nav-menu a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        window.scrollTo({
            top: targetElement.offsetTop - 70, // Adjust for navbar height
            behavior: 'smooth'
        });
        // Close mobile menu
        document.getElementById('nav-menu').classList.remove('active');
        document.querySelector('.hamburger').classList.remove('active');
        document.querySelector('.hamburger').setAttribute('aria-expanded', 'false');
    });
});

// Hamburger menu toggle
document.querySelector('.hamburger').addEventListener('click', function() {
    document.getElementById('nav-menu').classList.toggle('active');
    this.classList.toggle('active');
    const expanded = this.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
    this.setAttribute('aria-expanded', expanded);
});

// Modal functions with accessibility
function openModal(modalId) {
    const modal = document.getElementById(modalId + '-modal');
    modal.style.display = 'block';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId + '-modal');
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside or pressing Escape
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        event.target.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal[style*="display: block"]');
        openModals.forEach(modal => {
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = 'auto';
        });
    }
});

// Initialize enhanced features
createEnhancedStars();

// Intersection Observer for better performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});