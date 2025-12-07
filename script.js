/**
 * TIKTOK ROSE - PUBG MEMORIES COLLECTION
 * Premium Gaming Portfolio JavaScript
 */

// =============================================
// CONFIGURATION
// =============================================
const CONFIG = {
    photos: [
        './assets/images/WhatsApp Image 2025-12-07 at 14.30.54_a98bbefd.jpg',
        './assets/images/WhatsApp Image 2025-12-07 at 14.30.55_908ea0b0.jpg',
        './assets/images/WhatsApp Image 2025-12-07 at 14.30.55_afefafcd.jpg',
        './assets/images/WhatsApp Image 2025-12-07 at 14.30.55_e6471995.jpg',
        './assets/images/WhatsApp Image 2025-12-07 at 14.30.56_437b4c69.jpg',
        './assets/images/WhatsApp Image 2025-12-07 at 14.30.56_6b12715f.jpg',
        './assets/images/WhatsApp Image 2025-12-07 at 14.30.57_17537b8f.jpg',
        './assets/images/WhatsApp Image 2025-12-07 at 14.30.57_a5b94a88.jpg',
        './assets/images/WhatsApp Image 2025-12-07 at 14.30.57_e77510fd.jpg'
    ],
    videos: [
        './assets/videos/WhatsApp Video 2025-12-07 at 14.30.41_72d5059d.mp4',
        './assets/videos/WhatsApp Video 2025-12-07 at 14.30.42_a26172ab.mp4',
        './assets/videos/WhatsApp Video 2025-12-07 at 14.30.50_35e501db.mp4',
        './assets/videos/WhatsApp Video 2025-12-07 at 14.30.50_502372b3.mp4',
        './assets/videos/WhatsApp Video 2025-12-07 at 14.30.52_41163bb0.mp4',
        './assets/videos/WhatsApp Video 2025-12-07 at 14.30.52_837dff7b.mp4',
        './assets/videos/WhatsApp Video 2025-12-07 at 14.33.01_0d5edacd.mp4'
    ]
};

// State
let currentPhotoIndex = 0;

// =============================================
// DOM ELEMENTS
// =============================================
const elements = {
    loader: document.getElementById('loader'),
    navbar: document.querySelector('.navbar'),
    hamburger: document.getElementById('hamburger'),
    navMenu: document.getElementById('navMenu'),
    navLinks: document.querySelectorAll('.nav-link'),
    photoGrid: document.getElementById('photoGrid'),
    videoGrid: document.getElementById('videoGrid'),
    photoModal: document.getElementById('photoModal'),
    videoModal: document.getElementById('videoModal'),
    contactModal: document.getElementById('contactModal'),
    modalImage: document.getElementById('modalImage'),
    modalVideo: document.getElementById('modalVideo'),
    currentIndex: document.getElementById('currentIndex'),
    totalPhotos: document.getElementById('totalPhotos'),
    floatingContact: document.getElementById('floatingContact'),
    currentYear: document.getElementById('currentYear'),
    particles: document.getElementById('particles')
};

// =============================================
// LOADER
// =============================================
function initLoader() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            elements.loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
            initCounterAnimation();
        }, 2500);
    });
}

// =============================================
// PARTICLES ANIMATION
// =============================================
function initParticles() {
    const canvas = elements.particles;
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const particleCount = 50;
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1,
            opacity: Math.random() * 0.5 + 0.1,
            color: Math.random() > 0.5 ? '#00d4ff' : '#ff6b35'
        };
    }
    
    function initParticlesArray() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(createParticle());
        }
    }
    
    function drawParticle(particle) {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
    }
    
    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    ctx.beginPath();
                    ctx.strokeStyle = particles[i].color;
                    ctx.globalAlpha = 0.1 * (1 - distance / 150);
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            }
        }
    }
    
    function updateParticle(particle) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            drawParticle(particle);
            updateParticle(particle);
        });
        
        connectParticles();
        requestAnimationFrame(animate);
    }
    
    resize();
    initParticlesArray();
    animate();
    
    window.addEventListener('resize', () => {
        resize();
        initParticlesArray();
    });
}

// =============================================
// NAVIGATION
// =============================================
function initNavigation() {
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            elements.navbar.classList.add('scrolled');
        } else {
            elements.navbar.classList.remove('scrolled');
        }
        
        // Update active nav link
        updateActiveNavLink();
    });
    
    // Hamburger menu
    elements.hamburger.addEventListener('click', () => {
        elements.hamburger.classList.toggle('active');
        elements.navMenu.classList.toggle('active');
    });
    
    // Close menu on link click
    elements.navLinks.forEach(link => {
        link.addEventListener('click', () => {
            elements.hamburger.classList.remove('active');
            elements.navMenu.classList.remove('active');
        });
    });
    
    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!elements.navMenu.contains(e.target) && !elements.hamburger.contains(e.target)) {
            elements.hamburger.classList.remove('active');
            elements.navMenu.classList.remove('active');
        }
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section, header');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        
        if (scrollPos >= top && scrollPos < top + height) {
            elements.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// =============================================
// PHOTO GALLERY
// =============================================
function initPhotoGallery() {
    elements.totalPhotos.textContent = CONFIG.photos.length;
    
    CONFIG.photos.forEach((photo, index) => {
        const photoItem = document.createElement('div');
        photoItem.className = 'photo-item reveal';
        photoItem.innerHTML = `
            <img src="${photo}" alt="PUBG Memory ${index + 1}" loading="lazy">
            <div class="photo-overlay">
                <i class="fas fa-expand"></i>
            </div>
        `;
        
        photoItem.addEventListener('click', () => openPhotoModal(index));
        elements.photoGrid.appendChild(photoItem);
    });
}

function openPhotoModal(index) {
    currentPhotoIndex = index;
    updateModalImage();
    elements.photoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePhotoModal() {
    elements.photoModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updateModalImage() {
    elements.modalImage.src = CONFIG.photos[currentPhotoIndex];
    elements.currentIndex.textContent = currentPhotoIndex + 1;
}

function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % CONFIG.photos.length;
    updateModalImage();
}

function prevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + CONFIG.photos.length) % CONFIG.photos.length;
    updateModalImage();
}

// =============================================
// VIDEO GALLERY
// =============================================
function initVideoGallery() {
    CONFIG.videos.forEach((video, index) => {
        const videoItem = document.createElement('div');
        videoItem.className = 'video-item reveal';
        videoItem.innerHTML = `
            <video class="video-thumbnail" preload="metadata" muted>
                <source src="${video}" type="video/mp4">
            </video>
            <div class="video-play-btn">
                <i class="fas fa-play"></i>
            </div>
            <span class="video-duration">Video ${index + 1}</span>
        `;
        
        videoItem.addEventListener('click', () => openVideoModal(video));
        elements.videoGrid.appendChild(videoItem);
        
        // Load thumbnail
        const thumbnail = videoItem.querySelector('.video-thumbnail');
        thumbnail.addEventListener('loadeddata', () => {
            thumbnail.currentTime = 1;
        });
    });
}

function openVideoModal(videoSrc) {
    const videoWrapper = elements.modalVideo.parentElement;
    
    // Reset classes
    videoWrapper.classList.remove('portrait', 'landscape');
    
    elements.modalVideo.src = videoSrc;
    elements.videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Detect video orientation once metadata is loaded
    elements.modalVideo.addEventListener('loadedmetadata', function onMetaLoaded() {
        const videoWidth = elements.modalVideo.videoWidth;
        const videoHeight = elements.modalVideo.videoHeight;
        
        if (videoHeight > videoWidth) {
            videoWrapper.classList.add('portrait');
        } else {
            videoWrapper.classList.add('landscape');
        }
        
        elements.modalVideo.removeEventListener('loadedmetadata', onMetaLoaded);
    });
    
    elements.modalVideo.play();
}

function closeVideoModal() {
    elements.modalVideo.pause();
    elements.modalVideo.currentTime = 0;
    elements.modalVideo.src = '';
    elements.videoModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset wrapper classes
    const videoWrapper = elements.modalVideo.parentElement;
    videoWrapper.classList.remove('portrait', 'landscape');
}

// =============================================
// CONTACT MODAL
// =============================================
function initContactModal() {
    elements.floatingContact.addEventListener('click', () => {
        elements.contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

function closeContactModal() {
    elements.contactModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// =============================================
// MODAL EVENT LISTENERS
// =============================================
function initModalListeners() {
    // Photo modal
    elements.photoModal.querySelector('.modal-overlay').addEventListener('click', closePhotoModal);
    elements.photoModal.querySelector('.modal-close').addEventListener('click', closePhotoModal);
    elements.photoModal.querySelector('.modal-prev').addEventListener('click', prevPhoto);
    elements.photoModal.querySelector('.modal-next').addEventListener('click', nextPhoto);
    
    // Video modal
    elements.videoModal.querySelector('.modal-overlay').addEventListener('click', closeVideoModal);
    elements.videoModal.querySelector('.modal-close').addEventListener('click', closeVideoModal);
    
    // Contact modal
    elements.contactModal.querySelector('.modal-overlay').addEventListener('click', closeContactModal);
    elements.contactModal.querySelector('.modal-close').addEventListener('click', closeContactModal);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (elements.photoModal.classList.contains('active')) {
            if (e.key === 'ArrowRight') nextPhoto();
            if (e.key === 'ArrowLeft') prevPhoto();
            if (e.key === 'Escape') closePhotoModal();
        }
        
        if (elements.videoModal.classList.contains('active')) {
            if (e.key === 'Escape') closeVideoModal();
        }
        
        if (elements.contactModal.classList.contains('active')) {
            if (e.key === 'Escape') closeContactModal();
        }
    });
}

// =============================================
// SCROLL ANIMATIONS
// =============================================
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => observer.observe(el));
}

// =============================================
// COUNTER ANIMATION
// =============================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// =============================================
// FOOTER YEAR
// =============================================
function initFooterYear() {
    elements.currentYear.textContent = new Date().getFullYear();
}

// =============================================
// SMOOTH SCROLL
// =============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =============================================
// TOUCH SUPPORT FOR MOBILE
// =============================================
function initTouchSupport() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    elements.photoModal.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    elements.photoModal.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextPhoto();
            } else {
                prevPhoto();
            }
        }
    }
}

// =============================================
// PRELOAD IMAGES
// =============================================
function preloadImages() {
    CONFIG.photos.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// =============================================
// INITIALIZE
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initParticles();
    initNavigation();
    initPhotoGallery();
    initVideoGallery();
    initContactModal();
    initModalListeners();
    initFooterYear();
    initSmoothScroll();
    initTouchSupport();
    preloadImages();
    
    // Initialize scroll animations after content is loaded
    setTimeout(initScrollAnimations, 100);
});

// Reinitialize on window load for lazy-loaded content
window.addEventListener('load', () => {
    initScrollAnimations();
});

