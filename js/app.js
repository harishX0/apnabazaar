import products from './data.js';

// --- State Management ---
let state = {
    currentView: 'home', // 'home', 'shop', 'product', 'checkout', 'about', 'contact'
    selectedProductId: null,
    currentCategory: 'All',
    cart: JSON.parse(localStorage.getItem('moda_cart')) || []
};

// --- DOM Elements ---
const appContainer = document.getElementById('app');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

// --- Initialization ---
function init() {
    renderView();
    updateCartUI();
    setupEventListeners();
}

// --- View Rendering ---
function renderView() {
    appContainer.innerHTML = '';
    
    // Update active nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.dataset.link === state.currentView) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    switch (state.currentView) {
        case 'home':
            renderHome();
            break;
        case 'shop':
            renderShop();
            break;
        case 'product':
            renderProductDetail(state.selectedProductId);
            break;
        case 'checkout':
            renderCheckout();
            break;
        case 'about':
            renderAbout();
            break;
        case 'contact':
            renderContact();
            break;
        default:
            renderHome();
    }
    
    window.scrollTo(0, 0);
}

function renderHome() {
    const heroHTML = `
        <section class="hero">
            <div class="hero-content">
                <p style="text-transform: uppercase; letter-spacing: 4px; font-size: 0.9rem; margin-bottom: 20px;">New Collection 2026</p>
                <h1>Elevate Your Daily Ritual</h1>
                <p>Sophisticated minimalist essentials designed for the modern individual who values quality above all.</p>
                <button class="btn-primary" id="shop-now-btn">Explore Collection</button>
            </div>
        </section>

        <section class="container" style="margin-bottom: 100px;">
            <div class="section-header">
                <span class="section-subtitle">Curated Categories</span>
                <h2 class="section-title">Shop by Mindset</h2>
            </div>
            <div class="categories-grid">
                <div class="category-card" data-category="Shirts">
                    <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800" alt="Shirts">
                    <div class="category-overlay">
                        <h3>The Perfect Shirt</h3>
                        <span class="category-link">Shop Collection</span>
                    </div>
                </div>
                <div class="category-card" data-category="Outerwear">
                    <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800" alt="Outerwear">
                    <div class="category-overlay">
                        <h3>Timeless Layers</h3>
                        <span class="category-link">Shop Collection</span>
                    </div>
                </div>
                <div class="category-card" data-category="Pants">
                    <img src="https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800" alt="Pants">
                    <div class="category-overlay">
                        <h3>Modern Bottoms</h3>
                        <span class="category-link">Shop Collection</span>
                    </div>
                </div>
            </div>
        </section>

        <section class="container">
            <div class="section-header">
                <span class="section-subtitle">Season Highlights</span>
                <h2 class="section-title">Featured Pieces</h2>
            </div>
            <div class="product-grid">
                ${products.slice(0, 3).map(product => createProductCard(product)).join('')}
            </div>
            <div style="text-align: center; margin-top: 40px;">
                <a href="#" data-link="shop" class="category-link" style="color: var(--primary-color); border-color: var(--primary-color);">View All Products</a>
            </div>
        </section>

        <section class="newsletter-section">
            <div class="container">
                <div class="newsletter-content">
                    <span class="section-subtitle">Stay Inspired</span>
                    <h2 class="section-title">The MODA Journal</h2>
                    <p style="color: var(--text-muted);">Subscribe to receive early access to new collections, exclusive events, and minimalist styling tips.</p>
                    <form class="newsletter-form">
                        <input type="email" placeholder="Email Address" required>
                        <button type="submit">Join</button>
                    </form>
                </div>
            </div>
        </section>

        <section class="container" style="margin: 120px auto; text-align: center;">
            <div style="max-width: 800px; margin: 0 auto;">
                <span class="section-subtitle">Our Ethos</span>
                <h2 class="section-title" style="margin-bottom: 30px;">Quiet Luxury. Lasting Quality.</h2>
                <p style="font-size: 1.2rem; color: var(--text-muted); line-height: 1.8; margin-bottom: 40px;">
                    We believe that your wardrobe should be a reflection of your values. That's why we focus on ethically sourced materials and timeless designs that transcend seasons.
                </p>
                <a href="#" data-link="about" class="btn-primary" style="background: var(--primary-color);">Discover Our Story</a>
            </div>
        </section>
    `;
    appContainer.innerHTML = heroHTML;
    
    document.getElementById('shop-now-btn').addEventListener('click', () => {
        state.currentView = 'shop';
        renderView();
    });

    // Category card listeners
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            state.currentCategory = card.dataset.category;
            state.currentView = 'shop';
            renderView();
        });
    });

    // Re-attach listeners for dynamically added data-link
    appContainer.querySelectorAll('[data-link]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            state.currentView = link.dataset.link;
            renderView();
        });
    });
    
    attachProductCardListeners();
}

function renderShop() {
    const categories = ['All', ...new Set(products.map(p => p.category))];
    
    const filteredProducts = state.currentCategory === 'All' 
        ? products 
        : products.filter(p => p.category === state.currentCategory);

    const shopHTML = `
        <section class="container" style="padding-top: 40px;">
            <h2 class="section-title">Shop Collection</h2>
            
            <div class="category-filters">
                ${categories.map(cat => `
                    <button class="filter-btn ${state.currentCategory === cat ? 'active' : ''}" data-category="${cat}">
                        ${cat}
                    </button>
                `).join('')}
            </div>

            <div class="product-grid">
                ${filteredProducts.length > 0 
                    ? filteredProducts.map(product => createProductCard(product)).join('')
                    : '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found in this category.</p>'
                }
            </div>
        </section>
    `;
    appContainer.innerHTML = shopHTML;

    // Filter listeners
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            state.currentCategory = btn.dataset.category;
            renderShop();
        });
    });

    attachProductCardListeners();
}

function renderAbout() {
    const aboutHTML = `
        <section class="container" style="padding: 80px 20px;">
            <div class="about-grid">
                <div class="about-image">
                    <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1000" alt="About MODA">
                </div>
                <div class="about-content">
                    <p class="product-category">Since 2024</p>
                    <h2 style="font-size: 3rem; margin-bottom: 20px;">The MODA Story</h2>
                    <p style="margin-bottom: 20px; color: var(--text-muted);">
                        MODA was founded on the principle that fashion should be both beautiful and responsible. We saw a world filled with fast fashion and decided to take a different path—one of intentional design and lasting quality.
                    </p>
                    <p style="margin-bottom: 20px; color: var(--text-muted);">
                        Our mission is to provide modern essentials that empower individuals to express their unique style through minimalist silhouettes and premium materials. Every stitch is a commitment to excellence.
                    </p>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 40px;">
                        <div>
                            <h4>Ethical Sourcing</h4>
                            <p style="font-size: 0.9rem; color: var(--text-muted);">We work exclusively with certified fair-trade factories.</p>
                        </div>
                        <div>
                            <h4>Sustainable Materials</h4>
                            <p style="font-size: 0.9rem; color: var(--text-muted);">100% organic cotton and recycled fabrics.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
    appContainer.innerHTML = aboutHTML;
}

function renderContact() {
    const contactHTML = `
        <section class="container" style="padding: 80px 20px;">
            <div class="contact-header" style="text-align: center; margin-bottom: 60px;">
                <h2 style="font-size: 3rem;">Get in Touch</h2>
                <p style="color: var(--text-muted);">We'd love to hear from you. Reach out with any questions or feedback.</p>
            </div>
            
            <div class="checkout-container"> <!-- Reuse grid structure -->
                <div class="checkout-form-section">
                    <form id="contact-form" class="checkout-form">
                        <div class="form-group">
                            <label>Name</label>
                            <input type="text" placeholder="Your Name" required>
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" placeholder="your@email.com" required>
                        </div>
                        <div class="form-group">
                            <label>Subject</label>
                            <input type="text" placeholder="What can we help with?">
                        </div>
                        <div class="form-group">
                            <label>Message</label>
                            <textarea placeholder="Your message here..." style="height: 150px;" required></textarea>
                        </div>
                        <button type="submit" class="checkout-btn">Send Message</button>
                    </form>
                </div>
                
                <div class="order-summary-section"> <!-- Reuse styling -->
                    <h3>Visit Our Studio</h3>
                    <p style="margin: 20px 0; color: var(--text-muted);">
                        123 Fashion Street, Suite 500<br>
                        Mumbai, Maharashtra 400001
                    </p>
                    
                    <h3>Customer Support</h3>
                    <p style="margin: 20px 0; color: var(--text-muted);">
                        Email: support@modafashion.com<br>
                        Phone: +91 22 1234 5678
                    </p>
                    
                    <h3>Hours</h3>
                    <p style="margin: 20px 0; color: var(--text-muted);">
                        Mon - Fri: 9am - 6pm<br>
                        Sat: 10am - 4pm
                    </p>
                </div>
            </div>
        </section>
    `;
    appContainer.innerHTML = contactHTML;

    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Message sent! We will get back to you shortly.');
        state.currentView = 'home';
        renderView();
    });
}

function renderProductDetail(id) {
    const product = products.find(p => p.id === id);
    if (!product) return renderHome();

    const detailHTML = `
        <section class="container">
            <div class="product-detail">
                <div class="detail-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="detail-info">
                    <p class="product-category">${product.category}</p>
                    <h2>${product.name}</h2>
                    <p class="detail-price">₹${product.price.toLocaleString('en-IN')}</p>
                    <p class="detail-description">${product.description}</p>
                    <button class="add-to-cart-btn" id="detail-add-to-cart" data-id="${product.id}">
                        Add to Bag
                    </button>
                </div>
            </div>
        </section>
    `;
    appContainer.innerHTML = detailHTML;
    
    document.getElementById('detail-add-to-cart').addEventListener('click', (e) => {
        addToCart(parseInt(e.target.dataset.id));
    });
}

function renderCheckout() {
    if (state.cart.length === 0) {
        state.currentView = 'shop';
        return renderView();
    }

    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const checkoutHTML = `
        <section class="container" style="padding: 60px 20px;">
            <div class="checkout-container">
                <div class="checkout-form-section">
                    <h2>Shipping Details</h2>
                    <form id="payment-form" class="checkout-form">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="John Doe" required>
                        </div>
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="john@example.com" required>
                        </div>
                        <div class="form-group">
                            <label>Delivery Address</label>
                            <textarea placeholder="123 Fashion St, Mumbai, Maharashtra" required></textarea>
                        </div>
                        
                        <h2 style="margin-top: 40px;">Payment Method</h2>
                        <div class="payment-options">
                            <label class="payment-option">
                                <input type="radio" name="payment" value="card" checked>
                                <span>Credit/Debit Card</span>
                            </label>
                            <label class="payment-option">
                                <input type="radio" name="payment" value="upi">
                                <span>UPI (GPay, PhonePe)</span>
                            </label>
                            <label class="payment-option">
                                <input type="radio" name="payment" value="cod">
                                <span>Cash on Delivery</span>
                            </label>
                        </div>

                        <div id="card-details" class="card-details-grid">
                            <div class="form-group">
                                <label>Card Number</label>
                                <input type="text" placeholder="XXXX XXXX XXXX XXXX">
                            </div>
                            <div style="display: flex; gap: 20px;">
                                <div class="form-group" style="flex: 1;">
                                    <label>Expiry Date</label>
                                    <input type="text" placeholder="MM/YY">
                                </div>
                                <div class="form-group" style="flex: 1;">
                                    <label>CVV</label>
                                    <input type="text" placeholder="123">
                                </div>
                            </div>
                        </div>

                        <button type="submit" class="checkout-btn" style="margin-top: 30px;">Complete Purchase</button>
                    </form>
                </div>
                <div class="order-summary-section">
                    <h2>Order Summary</h2>
                    <div class="summary-items">
                        ${state.cart.map(item => `
                            <div class="summary-item">
                                <span>${item.name} (x${item.quantity})</span>
                                <span>₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="summary-total">
                        <span>Total Amount</span>
                        <span>₹${total.toLocaleString('en-IN')}</span>
                    </div>
                </div>
            </div>
        </section>
    `;
    appContainer.innerHTML = checkoutHTML;

    document.getElementById('payment-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Payment Successful! Thank you for shopping with MODA.');
        state.cart = [];
        saveCart();
        updateCartUI();
        state.currentView = 'home';
        renderView();
    });
}

function createProductCard(product) {
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <span class="product-badge">New Arrival</span>
                <img src="${product.image}" alt="${product.name}">
                <div class="add-to-cart-overlay" data-action="add-to-cart" data-id="${product.id}">
                    Add to Bag
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name" data-action="view-detail">${product.name}</h3>
                <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
            </div>
        </div>
    `;
}

function attachProductCardListeners() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const action = e.target.dataset.action || e.target.parentElement.dataset.action;
            const productId = parseInt(card.dataset.id);

            if (action === 'add-to-cart') {
                addToCart(productId);
            } else if (e.target.classList.contains('product-name') || e.target.closest('.product-image')) {
                state.currentView = 'product';
                state.selectedProductId = productId;
                renderView();
            }
        });
    });
}

// --- Cart Logic ---
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = state.cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    openCart();
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, delta) {
    const item = state.cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('moda_cart', JSON.stringify(state.cart));
}

function updateCartUI() {
    // Update count badge
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Render cart items
    cartItemsContainer.innerHTML = state.cart.length === 0 
        ? '<p style="text-align:center; padding: 20px;">Your bag is empty.</p>'
        : state.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <p class="cart-item-name">${item.name}</p>
                    <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="window.updateQty(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="window.updateQty(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="window.removeItem(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');

    // Update total price
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Expose functions to window for inline onclick handlers (simpler for this prototype)
window.updateQty = updateQuantity;
window.removeItem = removeFromCart;

// --- UI Helpers ---
function openCart() {
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
}

function closeCart() {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
}

// --- Event Listeners ---
function setupEventListeners() {
    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);

    document.querySelectorAll('[data-link]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            state.currentView = link.dataset.link;
            renderView();
        });
    });

    checkoutBtn.addEventListener('click', () => {
        if (state.cart.length === 0) return alert('Your bag is empty!');
        closeCart();
        state.currentView = 'checkout';
        renderView();
    });
}

// Start the app
init();