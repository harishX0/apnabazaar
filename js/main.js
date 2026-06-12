/**
 * Main JS for Shared UI and Global State
 */

// --- Global Features ---
let currentSlide = 0;

function initSlider() {
    const slider = document.getElementById('main-slider');
    if (!slider) return;
    
    const dotsContainer = document.getElementById('slider-dots');
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    // Clear existing dots
    dotsContainer.innerHTML = '';
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    // Auto slide every 5 seconds
    setInterval(() => {
        moveSlide(1);
    }, 5000);
}

function moveSlide(direction) {
    const slider = document.getElementById('main-slider');
    if (!slider) return;
    const slides = document.querySelectorAll('.slide');
    
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    updateSliderPosition();
}

function goToSlide(index) {
    currentSlide = index;
    updateSliderPosition();
}

function updateSliderPosition() {
    const slider = document.getElementById('main-slider');
    const dots = document.querySelectorAll('.dot');
    
    slider.style.transform = `translateX(-${currentSlide * 33.333}%)`;
    
    dots.forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function initBackToTop() {
    const btn = document.createElement('button');
    btn.innerHTML = '↑';
    btn.id = 'back-to-top';
    btn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 40px;
        height: 40px;
        background: var(--secondary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        box-shadow: var(--shadow);
        z-index: 999;
        font-weight: bold;
    `;
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            btn.style.display = 'block';
        } else {
            btn.style.display = 'none';
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderHeader();
    renderFooter();
    updateCartCount();
    updateWishlistCount();
    initBackToTop();
    initSlider();
});

// --- Theme Management ---
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// --- Dynamic UI Injection ---
function renderHeader() {
    const headerHtml = `
    <header>
        <div class="header-top">
            <div class="container">
                <div class="logo">
                    <a href="index.html"><span>Apna</span>Bazaar</a>
                </div>
                
                <div class="search-container">
                    <div class="search-wrapper">
                        <input type="text" placeholder="Search for products, brands and more">
                        <button>🔍</button>
                    </div>
                </div>

                <div class="nav-icons">
                    <button onclick="toggleTheme()" class="btn" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 5px 10px; border-radius: 4px;">🌓</button>
                    
                    <a href="login.html">
                        <span class="icon">👤</span>
                        <span>Login</span>
                    </a>
                    
                    <a href="wishlist.html" style="position: relative;">
                        <span class="icon">❤️</span>
                        <span>Wishlist</span>
                        <span id="wishlist-count" class="badge-count">0</span>
                    </a>
                    
                    <a href="cart.html" style="position: relative;">
                        <span class="icon">🛒</span>
                        <span>Cart</span>
                        <span id="cart-count" class="badge-count">0</span>
                    </a>
                </div>
            </div>
        </div>
        
        <div class="header-bottom">
            <div class="container">
                <nav>
                    <ul>
                        <li><a href="shop.html">All Mall</a></li>
                        <li><a href="shop.html?category=Smartphones">Smartphones</a></li>
                        <li><a href="shop.html?category=Laptops">Laptops</a></li>
                        <li><a href="shop.html?category=Shoes">Footwear</a></li>
                        <li><a href="shop.html?category=Grocery">Grocery</a></li>
                        <li><a href="shop.html?category=Healthcare">Health</a></li>
                        <li><a href="faq.html" style="color: #fb641b !important; font-weight: bold;">Offer Zone</a></li>
                    </ul>
                </nav>
            </div>
        </div>
    </header>
    `;
    
    // Ensure we don't duplicate headers
    const existingHeader = document.querySelector('header');
    if (existingHeader) {
        existingHeader.innerHTML = headerHtml.replace('<header>', '').replace('</header>', '');
    } else {
        const headerElement = document.createElement('header');
        headerElement.innerHTML = headerHtml.replace('<header>', '').replace('</header>', '');
        document.body.prepend(headerElement);
    }
}

function renderFooter() {
    const footerHtml = `
    <footer style="background: #172337; color: #878787; padding: 40px 0; margin-top: 50px;">
        <div class="container" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;">
            <div>
                <h4 style="color: white; margin-bottom: 20px;">ABOUT</h4>
                <ul>
                    <li><a href="contact.html">Contact Us</a></li>
                    <li><a href="about.html">About Us</a></li>
                    <li><a href="#">Careers</a></li>
                </ul>
            </div>
            <div>
                <h4 style="color: white; margin-bottom: 20px;">HELP</h4>
                <ul>
                    <li><a href="#">Payments</a></li>
                    <li><a href="#">Shipping</a></li>
                    <li><a href="#">Cancellation & Returns</a></li>
                    <li><a href="faq.html">FAQ</a></li>
                </ul>
            </div>
            <div>
                <h4 style="color: white; margin-bottom: 20px;">POLICY</h4>
                <ul>
                    <li><a href="#">Return Policy</a></li>
                    <li><a href="#">Terms Of Use</a></li>
                    <li><a href="#">Security</a></li>
                    <li><a href="privacy.html">Privacy</a></li>
                </ul>
            </div>
            <div>
                <h4 style="color: white; margin-bottom: 20px;">SOCIAL</h4>
                <ul>
                    <li><a href="#">Facebook</a></li>
                    <li><a href="#">Twitter</a></li>
                    <li><a href="#">YouTube</a></li>
                </ul>
            </div>
        </div>
        <div class="container" style="margin-top: 40px; border-top: 1px solid #454d5e; padding-top: 20px; text-align: center;">
            <p>&copy; 2026 ApnaBazaar.in - All Rights Reserved</p>
        </div>
    </footer>
    `;
    
    const existingFooter = document.querySelector('footer');
    if (existingFooter) {
        existingFooter.innerHTML = footerHtml.replace('<footer style="background: #172337; color: #878787; padding: 40px 0; margin-top: 50px;">', '').replace('</footer>', '');
    } else {
        const footerElement = document.createElement('footer');
        footerElement.style.cssText = "background: #172337; color: #878787; padding: 40px 0; margin-top: 50px;";
        footerElement.innerHTML = footerHtml.replace('<footer style="background: #172337; color: #878787; padding: 40px 0; margin-top: 50px;">', '').replace('</footer>', '');
        document.body.appendChild(footerElement);
    }
}

// --- Toast Notifications ---
function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// --- Cart/Wishlist Shared Logic ---
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) cartCountElement.innerText = count;
}

function updateWishlistCount() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const wishlistCountElement = document.getElementById('wishlist-count');
    if (wishlistCountElement) wishlistCountElement.innerText = wishlist.length;
}

// Export for other scripts
window.showToast = showToast;
window.updateCartCount = updateCartCount;
window.updateWishlistCount = updateWishlistCount;
window.toggleTheme = toggleTheme;
window.moveSlide = moveSlide;
