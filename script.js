// ============================================
// Global Variables
// ============================================
const gridCarousels = {};
let currentVoiceAudio = null;
let currentMusicAudio = null;
let currentMusicButton = null;
let isMusicPlaying = false;

// ============================================
// Love Reasons Data
// ============================================
const loveReasons = [
    'لأنك بتخليني أحس إني أحسن نسخة من نفسي',
    'لأن ضحكتك بتنور يومي',
    'لأنك بتفهميني من غير ما أتكلم',
    'لأن وجودك في حياتي نعمة',
    'لأنك السبب في سعادتي',
    'لأن قلبك أجمل حاجة فيكي',
    'لأنك بتشجعيني دايماً',
    'لأن معاكي كل حاجة أحلى',
    'لأنك حلمي اللي اتحقق',
    'لأني مش بعرف أتخيل حياتي من غيرك'
];

let currentReasonIndex = 0;
let isTyping = false;

// ============================================
// MUSIC MANAGER - حل مشكلة الموسيقى
// ============================================

/**
 * إيقاف كل الموسيقى بشكل صحيح
 */
function stopAllMusic() {
    if (currentMusicAudio) {
        try {
            currentMusicAudio.pause();
            currentMusicAudio.currentTime = 0;
            currentMusicAudio = null;
        } catch (e) {
            console.log('Error stopping music:', e);
        }
    }

    // إعادة تعيين كل الأزرار
    document.querySelectorAll('.music-play-btn').forEach(btn => {
        btn.classList.remove('playing');
        btn.textContent = '🎵 شغل الأغنية';
    });

    currentMusicButton = null;
    isMusicPlaying = false;
}

/**
 * تشغيل الموسيقى مع حل المشاكل
 */
function playTimelineMusic(button, musicSrc) {
    // التحقق من المدخلات
    if (!button || !musicSrc) {
        console.error('Invalid button or music source');
        return;
    }

    // لو نفس الزرار - Toggle
    if (currentMusicButton === button && isMusicPlaying) {
        stopAllMusic();
        return;
    }

    // إيقاف أي موسيقى شغالة
    stopAllMusic();

    try {
        // إنشاء Audio جديد
        currentMusicAudio = new Audio(musicSrc);
        currentMusicAudio.loop = true;
        currentMusicAudio.volume = 0;

        // معالجة الأخطاء
        currentMusicAudio.onerror = function() {
            console.error('Failed to load music:', musicSrc);
            button.textContent = '❌ خطأ في التحميل';
            button.classList.remove('playing');
            currentMusicAudio = null;
            isMusicPlaying = false;
        };

        // عند انتهاء التحميل
        currentMusicAudio.oncanplaythrough = function() {
            console.log('Music loaded successfully');
        };

        // محاولة التشغيل
        const playPromise = currentMusicAudio.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                // نجح التشغيل
                fadeInAudio(currentMusicAudio);
                button.classList.add('playing');
                button.textContent = '⏸️ إيقاف الأغنية';
                currentMusicButton = button;
                isMusicPlaying = true;
                console.log('Music playing:', musicSrc);
            }).catch(error => {
                console.error('Play failed:', error);
                button.textContent = '🔊 اضغط للتشغيل';
                currentMusicAudio = null;
                isMusicPlaying = false;
            });
        }
    } catch (error) {
        console.error('Error creating audio:', error);
        button.textContent = '❌ خطأ';
    }
}

/**
 * Fade In للصوت
 */
function fadeInAudio(audio, duration = 1000) {
    if (!audio) return;

    const steps = 20;
    const stepTime = duration / steps;
    const volumeStep = 0.7 / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
        if (!audio || currentStep >= steps) {
            clearInterval(interval);
            return;
        }

        try {
            audio.volume = Math.min(0.7, volumeStep * currentStep);
            currentStep++;
        } catch (e) {
            clearInterval(interval);
        }
    }, stepTime);
}

/**
 * Fade Out للصوت
 */
function fadeOutAudio(audio, callback, duration = 800) {
    if (!audio) {
        if (callback) callback();
        return;
    }

    const steps = 15;
    const stepTime = duration / steps;
    const initialVolume = audio.volume;
    const volumeStep = initialVolume / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
        if (!audio || currentStep >= steps) {
            clearInterval(interval);
            if (audio) audio.volume = 0;
            if (callback) callback();
            return;
        }

        try {
            audio.volume = Math.max(0, initialVolume - (volumeStep * currentStep));
            currentStep++;
        } catch (e) {
            clearInterval(interval);
            if (callback) callback();
        }
    }, stepTime);
}

// ============================================
// Days Counter
// ============================================
function updateDaysCounter() {
    const startDate = new Date('2020-01-14');
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const counterElement = document.getElementById('daysCount');
    if (counterElement) {
        animateCounter(counterElement, 0, diffDays, 2000);
    }
}

function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ============================================
// Start Story
// ============================================
function startStory() {
    const hero = document.getElementById('hero');
    const timeline = document.getElementById('timeline');
    const themeSwitcher = document.getElementById('themeSwitcher');
    const loveReasonsBook = document.getElementById('loveReasonsBook');

    hero.classList.add('slide-up');
    document.body.classList.remove('no-scroll');

    setTimeout(() => {
        timeline.classList.add('visible');
        themeSwitcher.classList.add('visible');
        loveReasonsBook.classList.add('visible');
        animateTimelineLine();
        initScrollAnimations();
    }, 1200);
}

// ============================================
// Timeline Toggle
// ============================================
function toggleTimeline(button) {
    const wrapper = button.parentElement;
    const entry = wrapper.parentElement;
    const content = entry.querySelector('.timeline-content');
    const isExpanded = content.classList.contains('expanded');

    if (!isExpanded) {
        // قفل كل التواريخ التانية
        document.querySelectorAll('.timeline-content.expanded').forEach(otherContent => {
            if (otherContent !== content) {
                otherContent.classList.remove('expanded');

                // إيقاف الفيديوهات
                const videos = otherContent.querySelectorAll('video');
                videos.forEach(video => {
                    video.pause();
                    video.currentTime = 0;
                });
            }
        });

        // إيقاف الموسيقى عند فتح تاريخ جديد
        stopAllMusic();

        // فتح التاريخ الجديد
        content.classList.add('expanded');

        // تحميل الكاروسيل
        const carousel = content.querySelector('.carousel-grid');
        if (carousel) {
            const carouselId = carousel.dataset.carousel;
            if (!gridCarousels[carouselId]) {
                initGridCarousel(carouselId);
            }
        }

        // تحميل الفيديوهات
        setTimeout(() => {
            const videos = content.querySelectorAll('video[data-src]');
            videos.forEach(video => {
                if (!video.src) {
                    const src = video.getAttribute('data-src');
                    video.src = src;
                    video.removeAttribute('data-src');

                    video.onloadeddata = () => {
                        video.classList.add('loaded');
                        video.parentElement.classList.add('loaded');
                    };

                    video.load();
                }
            });
        }, 300);
    } else {
        // قفل التاريخ الحالي
        content.classList.remove('expanded');

        // إيقاف الفيديوهات والموسيقى
        const videos = content.querySelectorAll('video');
        videos.forEach(video => {
            video.pause();
            video.currentTime = 0;
        });

        stopAllMusic();
    }
}

// ============================================
// Theme Switcher
// ============================================
function switchTheme(theme) {
    const body = document.body;
    body.className = body.className.replace(/\w+-theme/g, '').trim();

    if (theme !== 'light') {
        body.classList.add(theme + '-theme');
    }

    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.theme-btn.${theme}`).classList.add('active');

    localStorage.setItem('theme', theme);
}

// ============================================
// Grid Carousel Functions
// ============================================
function initGridCarousel(carouselId) {
    const carousel = document.querySelector(`[data-carousel="${carouselId}"]`);
    if (!carousel) return;

    const items = carousel.querySelectorAll('.grid-item');
    const indicatorsContainer = carousel.querySelector('.grid-indicators');

    const itemsPerPage = getItemsPerPage();
    const totalPages = Math.ceil(items.length / itemsPerPage);

    gridCarousels[carouselId] = {
        currentPage: 0,
        totalPages: totalPages,
        itemsPerPage: itemsPerPage,
        totalItems: items.length
    };

    // إنشاء المؤشرات
    indicatorsContainer.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
        const indicator = document.createElement('div');
        indicator.className = 'grid-indicator' + (i === 0 ? ' active' : '');
        indicator.onclick = () => goToGridPage(carouselId, i);
        indicatorsContainer.appendChild(indicator);
    }

    // تحميل الصور
    items.forEach((item, index) => {
        const img = item.querySelector('img[data-src]');

        if (img) {
            const src = img.getAttribute('data-src');
            img.onload = () => {
                img.classList.add('loaded');
                item.classList.add('loaded');
            };
            img.onerror = () => {
                console.error('Failed to load image:', src);
                item.classList.add('loaded');
            };
            img.src = src;
            img.removeAttribute('data-src');
        }
    });

    updateGridCarousel(carouselId);
}

function getItemsPerPage() {
    const width = window.innerWidth;
    if (width <= 640) return 1;
    if (width <= 1024) return 2;
    return 3;
}

function updateGridCarousel(carouselId) {
    const carousel = document.querySelector(`[data-carousel="${carouselId}"]`);
    if (!carousel) return;

    const indicators = carousel.querySelectorAll('.grid-indicator');
    const data = gridCarousels[carouselId];

    if (!data) return;

    const items = carousel.querySelectorAll('.grid-item');
    items.forEach((item, index) => {
        item.style.display = 'none';
    });

    const startIndex = data.currentPage * data.itemsPerPage;
    const endIndex = Math.min(startIndex + data.itemsPerPage, data.totalItems);

    for (let i = startIndex; i < endIndex; i++) {
        if (items[i]) {
            items[i].style.display = 'block';
        }
    }

    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === data.currentPage);
    });
}

function nextGridSlide(carouselId) {
    const data = gridCarousels[carouselId];
    if (!data) return;

    data.currentPage = (data.currentPage + 1) % data.totalPages;
    updateGridCarousel(carouselId);
}

function prevGridSlide(carouselId) {
    const data = gridCarousels[carouselId];
    if (!data) return;

    data.currentPage = (data.currentPage - 1 + data.totalPages) % data.totalPages;
    updateGridCarousel(carouselId);
}

function goToGridPage(carouselId, page) {
    const data = gridCarousels[carouselId];
    if (!data) return;

    data.currentPage = page;
    updateGridCarousel(carouselId);
}

window.addEventListener('resize', () => {
    Object.keys(gridCarousels).forEach(carouselId => {
        const oldItemsPerPage = gridCarousels[carouselId].itemsPerPage;
        const newItemsPerPage = getItemsPerPage();

        if (oldItemsPerPage !== newItemsPerPage) {
            gridCarousels[carouselId].itemsPerPage = newItemsPerPage;
            gridCarousels[carouselId].totalPages = Math.ceil(
                gridCarousels[carouselId].totalItems / newItemsPerPage
            );
            gridCarousels[carouselId].currentPage = 0;

            const carousel = document.querySelector(`[data-carousel="${carouselId}"]`);
            if (carousel) {
                const indicatorsContainer = carousel.querySelector('.grid-indicators');
                indicatorsContainer.innerHTML = '';
                for (let i = 0; i < gridCarousels[carouselId].totalPages; i++) {
                    const indicator = document.createElement('div');
                    indicator.className = 'grid-indicator' + (i === 0 ? ' active' : '');
                    indicator.onclick = () => goToGridPage(carouselId, i);
                    indicatorsContainer.appendChild(indicator);
                }
            }

            updateGridCarousel(carouselId);
        }
    });
});

// ============================================
// Voice Message Player
// ============================================
function playVoice(button, voiceSrc) {
    if (currentVoiceAudio && !currentVoiceAudio.paused) {
        currentVoiceAudio.pause();
        currentVoiceAudio.currentTime = 0;
        document.querySelectorAll('.voice-btn').forEach(btn => {
            btn.classList.remove('playing');
            btn.textContent = '🎤 اسمع رسالتي ليكي';
        });

        if (currentVoiceAudio.src.endsWith(voiceSrc)) {
            currentVoiceAudio = null;
            return;
        }
    }

    currentVoiceAudio = new Audio(voiceSrc);
    button.classList.add('playing');
    button.textContent = '⏸️ إيقاف الرسالة';

    currentVoiceAudio.play();

    currentVoiceAudio.onended = () => {
        button.classList.remove('playing');
        button.textContent = '🎤 اسمع رسالتي ليكي';
        currentVoiceAudio = null;
    };
}

// ============================================
// Love Reasons Modal
// ============================================
function openLoveReasonsModal() {
    const modal = document.getElementById('loveReasonsModal');
    const card = document.getElementById('reasonCard');

    modal.classList.add('show');

    setTimeout(() => {
        card.classList.add('flipped');
        setTimeout(() => {
            showReason(0);
        }, 400);
    }, 100);
}

function closeLoveReasonsModal() {
    const modal = document.getElementById('loveReasonsModal');
    const card = document.getElementById('reasonCard');

    card.classList.remove('flipped');
    setTimeout(() => {
        modal.classList.remove('show');
    }, 800);
}

function showNextReason() {
    currentReasonIndex = (currentReasonIndex + 1) % loveReasons.length;
    showReason(currentReasonIndex);
}

function showReason(index) {
    if (isTyping) return;

    const reasonText = document.getElementById('reasonText');
    const reasonNumber = document.getElementById('reasonNumber');
    const reason = loveReasons[index];

    reasonNumber.textContent = `السبب #${index + 1}`;
    reasonText.textContent = '';
    reasonText.classList.remove('typing-done');

    isTyping = true;
    let charIndex = 0;

    const typingInterval = setInterval(() => {
        if (charIndex < reason.length) {
            reasonText.textContent += reason[charIndex];
            charIndex++;
        } else {
            clearInterval(typingInterval);
            isTyping = false;
            reasonText.classList.add('typing-done');
        }
    }, 50);
}

// ============================================
// Scroll Animations
// ============================================
function animateTimelineLine() {
    const line = document.getElementById('timelineLine');
    const timeline = document.getElementById('timeline');

    setTimeout(() => {
        line.style.height = timeline.offsetHeight + 'px';
    }, 500);
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-entry, .video-message-section, .letter-section, .final-message').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// Hearts Animation
// ============================================
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// ============================================
// Particles
// ============================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        particlesContainer.appendChild(particle);
    }
}

// ============================================
// Cleanup on Page Unload
// ============================================
window.addEventListener('beforeunload', () => {
    stopAllMusic();
    if (currentVoiceAudio) {
        currentVoiceAudio.pause();
        currentVoiceAudio = null;
    }
});

// ============================================
// Initialize on Page Load
// ============================================
window.addEventListener('load', () => {
    const loadingOverlay = document.querySelector('.loading-overlay');

    setTimeout(() => {
        loadingOverlay.classList.add('hidden');
    }, 1000);

    updateDaysCounter();
    createParticles();

    const savedTheme = localStorage.getItem('theme') || 'light';
    switchTheme(savedTheme);

    setInterval(createHeart, 3000);

    console.log('Love Story initialized successfully!');
});
