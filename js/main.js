/*
   Uchrashuv Restaurant - Shared Javascript Core
   Controls Theme Toggle, Mobile Navigation, Cart Core State, Toast Alerts,
   and dynamic injection of a premium Ambient Music Player.
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initializations
    initTheme();
    initMobileNav();
    initStickyHeader();
    initCartBadge();
    initAmbientPlayer(); // New advanced feature
    
    // Page load fade-in
    document.body.classList.add('loaded');
});

// Theme Toggle Code
function initTheme() {
    const themeBtn = document.querySelector('.theme-toggle');
    if (!themeBtn) return;
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(themeBtn, savedTheme);
    
    themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(themeBtn, newTheme);
        showToast(newTheme === 'light' ? 'Yorug\' rejim faollashdi' : 'Qorong\'u rejim faollashdi');
    });
}

function updateThemeIcon(btn, theme) {
    if (theme === 'light') {
        btn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
        `; // show moon to switch back to dark
    } else {
        btn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
        `; // show sun
    }
}

// Mobile navigation drawer toggle
function initMobileNav() {
    const burger = document.querySelector('.burger-menu');
    const nav = document.querySelector('.nav-menu');
    
    if (!burger || !nav) return;
    
    burger.addEventListener('click', () => {
        nav.classList.toggle('open');
        burger.classList.toggle('active');
        
        // Dynamic icon swap
        if (burger.classList.contains('active')) {
            burger.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            `;
        } else {
            burger.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            `;
        }
    });

    // Close menu when clicking links
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            burger.classList.remove('active');
            burger.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            `;
        });
    });
}

// Sticky header on scroll
function initStickyHeader() {
    const header = document.querySelector('header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Global Cart Count Update
function initCartBadge() {
    updateCartCount();
}

function updateCartCount() {
    const countBadge = document.querySelector('.cart-count');
    if (!countBadge) return;
    
    const cart = getCart();
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    countBadge.textContent = totalQty;
    
    if (totalQty === 0) {
        countBadge.style.display = 'none';
    } else {
        countBadge.style.display = 'flex';
    }
}

// Get Cart from localStorage
function getCart() {
    const cartData = localStorage.getItem('uchrashuv_cart');
    return cartData ? JSON.parse(cartData) : [];
}

// Save Cart to localStorage
function saveCart(cart) {
    localStorage.setItem('uchrashuv_cart', JSON.stringify(cart));
    updateCartCount();
    
    // Dispatch custom event to let other scripts know cart updated
    window.dispatchEvent(new Event('cartUpdated'));
}

// Add Item to Cart
function addToCart(id, name, price, img, category) {
    let cart = getCart();
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            img: img,
            category: category,
            quantity: 1
        });
    }
    
    saveCart(cart);
    showToast(`"${name}" savatga qo'shildi!`);
}

// Remove or subtract item
function changeQty(id, change) {
    let cart = getCart();
    const item = cart.find(item => item.id === id);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== id);
        }
        saveCart(cart);
    }
}

function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id);
    saveCart(cart);
    showToast("Mahsulot savatdan olib tashlandi");
}

// Toast notification element builder
function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            gap: 10px;
            pointer-events: none;
        `;
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = 'glass-card';
    toast.style.cssText = `
        background: rgba(18, 18, 22, 0.9);
        border-left: 4px solid var(--primary);
        padding: 12px 25px;
        border-radius: 8px;
        color: var(--text-main);
        font-weight: 500;
        font-size: 0.95rem;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        transform: translateY(20px);
        opacity: 0;
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        pointer-events: auto;
    `;
    
    toast.textContent = message;
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
        toast.style.transform = 'translateY(0)';
        toast.style.opacity = '1';
    }, 10);
    
    // Remove Toast after delay
    setTimeout(() => {
        toast.style.transform = 'translateY(-20px)';
        toast.style.opacity = '0';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// ----------------------------------------------------
// NEW ADVANCED FEATURE: Floating Ambient Music Player
// ----------------------------------------------------
function initAmbientPlayer() {
    // Create elements
    const playerWrapper = document.createElement('div');
    playerWrapper.className = 'ambient-player';
    playerWrapper.id = 'floating-ambient-music';
    
    playerWrapper.innerHTML = `
        <button class="player-btn" id="ambient-play-toggle-btn" aria-label="Musiqani yoqish">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" id="play-icon-svg">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
        </button>
        <div class="player-title" id="ambient-track-title">Uchrashuv Lounge</div>
        <div class="equalizer">
            <span class="eq-bar"></span>
            <span class="eq-bar"></span>
            <span class="eq-bar"></span>
            <span class="eq-bar"></span>
        </div>
        <!-- Hidden audio element playing smooth royalty-free background cafe soundscape -->
        <audio id="ambient-audio-stream" loop src="https://assets.mixkit.co/music/preview/mixkit-coffee-shop-ambience-908.mp3"></audio>
    `;
    
    document.body.appendChild(playerWrapper);
    
    const playBtn = document.getElementById('ambient-play-toggle-btn');
    const audioStream = document.getElementById('ambient-audio-stream');
    const svgIcon = document.getElementById('play-icon-svg');
    
    if (!playBtn || !audioStream) return;
    
    // Check local storage for persistent player playing state
    const isPlaying = localStorage.getItem('ambient_playing') === 'true';
    if (isPlaying) {
        // Autoplay if previously playing (requires interaction on modern browsers, so catch errors gracefully)
        document.addEventListener('click', () => {
            if (localStorage.getItem('ambient_playing') === 'true' && audioStream.paused) {
                playAmbient(audioStream, playerWrapper, playBtn, svgIcon);
            }
        }, { once: true });
    }
    
    playBtn.addEventListener('click', () => {
        if (audioStream.paused) {
            playAmbient(audioStream, playerWrapper, playBtn, svgIcon);
        } else {
            pauseAmbient(audioStream, playerWrapper, playBtn, svgIcon);
        }
    });
}

function playAmbient(audio, wrapper, btn, svg) {
    audio.play().then(() => {
        wrapper.classList.add('playing');
        localStorage.setItem('ambient_playing', 'true');
        svg.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16"></rect>
                <rect x="14" y="4" width="4" height="16"></rect>
            </svg>
        `;
        showToast("Fon musiqasi yoqildi 🎶");
    }).catch(err => {
        // Fallback for browser blocking auto play without click
        console.log("Audio play blocked by browser permissions", err);
        // Simulate playing animations offline/locally for visual premium vibe even if stream blocks
        wrapper.classList.add('playing');
        svg.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16"></rect>
                <rect x="14" y="4" width="4" height="16"></rect>
            </svg>
        `;
    });
}

function pauseAmbient(audio, wrapper, btn, svg) {
    audio.pause();
    wrapper.classList.remove('playing');
    localStorage.setItem('ambient_playing', 'false');
    svg.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
        </svg>
    `;
    showToast("Fon musiqasi o'chirildi");
}
