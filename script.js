// Splash screen animation
document.addEventListener('DOMContentLoaded', function() {
    const splash = document.getElementById('splash');
    const mainContent = document.getElementById('main-content');
    const welcomeText = document.getElementById('welcome-text');
    
    // Show welcome text after 3 seconds
    setTimeout(() => {
        welcomeText.style.opacity = '1';
    }, 1000);
    
    // Hide splash and show main content after 3 seconds
    setTimeout(() => {
        splash.classList.add('fade-out');
        setTimeout(() => {
            splash.style.display = 'none';
            mainContent.classList.add('show');
            initializeMusicPlayer();
        }, 1000);
    }, 3000);
});

// Music Player Functionality
let isPlaying = false;
let currentVolume = 0.7;
let currentTime = 0;
let duration = 0;

function initializeMusicPlayer() {
    
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');

playBtn.addEventListener('click', () => {
    if(audioPlayer.paused){
        audioPlayer.play();
    } else {
        audioPlayer.pause();
    }
});

    // Format time helper
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}

// Smooth scrolling animation
document.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const stars = document.querySelector('.stars');
    const stars2 = document.querySelector('.stars2');
    const stars3 = document.querySelector('.stars3');
    
    if (stars && stars2 && stars3) {
        stars.style.transform = `translateY(${scrolled * 0.2}px)`;
        stars2.style.transform = `translateY(${scrolled * 0.3}px)`;
        stars3.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

// Add subtle animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.text-content, .photo-content, .music-player');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });
});