// Product data
const products = [
    {
        id: 1,
        name: 'Eau de Parfum - Midnight Rose',
        description: 'A captivating blend of rose petals and dark chocolate, perfect for evening occasions. Sophisticated and elegant.',
        price: 89.99,
        image: 'images/midnight-rose.jpg',
        category: 'Eau de Parfum',
        scent: 'Floral',
        size: '50ml',
        inStock: true
    },
    {
        id: 2,
        name: 'Eau de Toilette - Ocean Breeze',
        description: 'Fresh and invigorating scent inspired by the sea, with notes of citrus and marine accords. Perfect for daily wear.',
        price: 59.99,
        image: 'images/ocean-breeze.jpg',
        category: 'Eau de Toilette',
        scent: 'Fresh',
        size: '100ml',
        inStock: true
    },
    {
        id: 3,
        name: 'Parfum Intense - Amber Nights',
        description: 'Rich and sensual amber fragrance with warm spices and vanilla undertones. An unforgettable evening scent.',
        price: 129.99,
        image: 'images/amber-nights.jpg',
        category: 'Parfum Intense',
        scent: 'Oriental',
        size: '30ml',
        inStock: true
    },
    {
        id: 4,
        name: 'Eau de Parfum - Citrus Sunrise',
        description: 'Bright and energizing citrus blend with bergamot, orange, and grapefruit notes. Start your day refreshed.',
        price: 79.99,
        image: 'images/citrus-sunrise.jpg',
        category: 'Eau de Parfum',
        scent: 'Citrus',
        size: '75ml',
        inStock: true
    },
    {
        id: 5,
        name: 'Eau de Toilette - Lavender Fields',
        description: 'Calming lavender scent with hints of chamomile and vanilla for relaxation. Peaceful and serene.',
        price: 49.99,
        image: 'images/lavender-fields.jpg',
        category: 'Eau de Toilette',
        scent: 'Floral',
        size: '100ml',
        inStock: true
    },
    {
        id: 6,
        name: 'Parfum Intense - Leather & Smoke',
        description: 'Bold and masculine fragrance with leather, tobacco, and smoky notes. For the confident individual.',
        price: 149.99,
        image: 'images/leather-smoke.jpg',
        category: 'Parfum Intense',
        scent: 'Woody',
        size: '50ml',
        inStock: true
    }
];

// Cart functionality - Using in-memory storage instead of localStorage
let cart = [];

// DOM elements
const featuredProductsContainer = document.getElementById('featured-products');
const allProductsContainer = document.getElementById('all-products');
const productModal = document.getElementById('product-modal');
const productDetails = document.getElementById('product-details');
const closeModal = document.getElementById('close-modal');
const cartLink = document.getElementById('cart-link');
const cartCount = document.getElementById('cart-count');
const cartSection = document.getElementById('cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const contactForm = document.getElementById('contact-form');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const categoryFilter = document.getElementById('category-filter');
const scentFilter = document.getElementById('scent-filter');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize all features
function initializeApp() {
    loadFeaturedProducts();
    loadAllProducts();
    setupFilters();
    updateCartCount();
    setupNavigation();
    setupSmoothScrolling();
    setupContactForm();
    setupModalEvents();
    setupScrollEffects();
    setupNewsletterForm();
    addLoadingAnimations();
}

// Setup modal event listeners
function setupModalEvents() {
    closeModal.addEventListener('click', () => {
        closeProductModal();
    });

    window.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeProductModal();
        }
    });

    // Cart link click
    cartLink.addEventListener('click', (e) => {
        e.preventDefault();
        showCart();
    });

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && productModal.style.display === 'block') {
            closeProductModal();
        }
    });
}

// Close product modal with animation
function closeProductModal() {
    productModal.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => {
        productModal.style.display = 'none';
        productModal.style.animation = '';
    }, 300);
}

// Load featured products (first 3)
function loadFeaturedProducts() {
    const featuredProducts = products.slice(0, 3);
    featuredProductsContainer.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
    animateProductCards();
}

// Load all products
function loadAllProducts(filteredProducts = products) {
    allProductsContainer.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    animateProductCards();
}

// Create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center; color: #999; font-size: 14px; flex-direction: column; gap: 8px;">
                    <span style="font-size: 3rem;">🧴</span>
                    <span>${product.name}</span>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-meta">
                    <span>📦 ${product.category}</span>
                    <span>💧 ${product.size}</span>
                </div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="btn-view-details" onclick="showProductDetails(${product.id})">View Details</button>
            </div>
        </div>
    `;
}

// Animate product cards on load
function animateProductCards() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Show product details in modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    productDetails.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center; color: #999; flex-direction: column; gap: 12px;">
                    <span style="font-size: 4rem;">🧴</span>
                    <span style="font-size: 1rem;">${product.name}</span>
                </div>
            </div>
            <div class="product-detail-info">
                <h2>${product.name}</h2>
                <p>${product.description}</p>
                <div class="product-detail-meta">
                    <div class="meta-item">
                        <span class="meta-label">Category</span>
                        <span class="meta-value">${product.category}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Scent Family</span>
                        <span class="meta-value">${product.scent}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Size</span>
                        <span class="meta-value">${product.size}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Availability</span>
                        <span class="meta-value" style="color: ${product.inStock ? '#10b981' : '#ef4444'}">${product.inStock ? '✓ In Stock' : '✗ Out of Stock'}</span>
                    </div>
                </div>
                <div class="product-detail-price">$${product.price.toFixed(2)}</div>
                ${product.inStock ? `
                    <div class="quantity-selector">
                        <button class="quantity-btn" onclick="changeQuantity(-1)">−</button>
                        <input type="number" class="quantity-input" value="1" min="1" id="product-quantity">
                        <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
                    </div>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        🛒 Add to Cart
                    </button>
                ` : '<p style="color: #ef4444; font-weight: 600;">Currently out of stock</p>'}
            </div>
        </div>
    `;

    productModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Change quantity in modal
function changeQuantity(delta) {
    const quantityInput = document.getElementById('product-quantity');
    if (!quantityInput) return;
    
    let quantity = parseInt(quantityInput.value) + delta;
    if (quantity < 1) quantity = 1;
    if (quantity > 99) quantity = 99;
    quantityInput.value = quantity;
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const quantityInput = document.getElementById('product-quantity');
    const quantity = quantityInput ? parseInt(quantityInput.value) : 1;

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }

    updateCartCount();
    closeProductModal();
    document.body.style.overflow = 'auto';
    showToast('Product added to cart!', 'success');
    
    // Animate cart icon
    const cartIcon = document.querySelector('.cart-link');
    cartIcon.style.animation = 'pulse 0.5s ease';
    setTimeout(() => {
        cartIcon.style.animation = '';
    }, 500);
}

// Update cart count in header
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Animate count change
    if (totalItems > 0) {
        cartCount.style.animation = 'pulse 0.3s ease';
        setTimeout(() => {
            cartCount.style.animation = '';
        }, 300);
    }
}

// Show cart section
function showCart() {
    cartSection.classList.remove('hidden');
    cartSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    renderCart();
}

// Render cart items
function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; background: white; border-radius: 16px;">
                <span style="font-size: 4rem; display: block; margin-bottom: 20px;">🛒</span>
                <h3 style="margin-bottom: 12px; color: var(--text-dark);">Your cart is empty</h3>
                <p style="color: var(--text-light); margin-bottom: 24px;">Discover our exquisite fragrances and add some to your cart</p>
                <a href="#products" class="btn btn-primary">Browse Products</a>
            </div>
        `;
        cartTotal.innerHTML = '';
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item" style="animation: slideInRight 0.3s ease ${index * 0.1}s both;">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center; color: #999; font-size: 12px; flex-direction: column; gap: 4px;">
                    <span style="font-size: 2rem;">🧴</span>
                    <span>${item.name}</span>
                </div>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
                <div class="cart-quantity">
                    <button onclick="updateCartItem(${index}, ${item.quantity - 1})" aria-label="Decrease quantity">−</button>
                    <span style="font-weight: 600; min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button onclick="updateCartItem(${index}, ${item.quantity + 1})" aria-label="Increase quantity">+</button>
                    <button onclick="removeCartItem(${index})" aria-label="Remove item">Remove</button>
                </div>
            </div>
            <div style="font-weight: 700; font-size: 1.2rem; color: var(--accent-color);">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    const shipping = subtotal > 100 ? 0 : 10;
    const total = subtotal + tax + shipping;

    cartTotal.innerHTML = `
        <div class="total-row">
            <span>Subtotal:</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="total-row">
            <span>Shipping:</span>
            <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
        </div>
        <div class="total-row">
            <span>Tax (8%):</span>
            <span>$${tax.toFixed(2)}</span>
        </div>
        <div class="total-row final">
            <span>Total:</span>
            <span>$${total.toFixed(2)}</span>
        </div>
        ${subtotal < 100 ? '<p style="text-align: center; color: var(--text-light); margin-top: 12px; font-size: 0.9rem;">💡 Free shipping on orders over $100</p>' : ''}
        <button onclick="checkout()" style="width: 100%; margin-top: 20px;" class="btn btn-primary">
            Proceed to Checkout →
        </button>
    `;
}

// Update cart item quantity
function updateCartItem(index, newQuantity) {
    if (newQuantity < 1) {
        removeCartItem(index);
        return;
    }
    if (newQuantity > 99) {
        showToast('Maximum quantity is 99', 'error');
        return;
    }
    
    cart[index].quantity = newQuantity;
    updateCartCount();
    renderCart();
}

// Remove cart item
function removeCartItem(index) {
    const itemName = cart[index].name;
    cart.splice(index, 1);
    updateCartCount();
    renderCart();
    showToast(`${itemName} removed from cart`, 'success');
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    
    showToast('Redirecting to checkout...', 'success');
    setTimeout(() => {
        alert('Checkout functionality would be implemented here with payment processing.\n\nYour order total: $' + calculateTotal().toFixed(2));
    }, 1000);
}

// Calculate total
function calculateTotal() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    const shipping = subtotal > 100 ? 0 : 10;
    return subtotal + tax + shipping;
}

// Setup filters
function setupFilters() {
    // Populate category filter
    const categories = ['All', ...new Set(products.map(p => p.category))];
    categoryFilter.innerHTML = categories.map(cat => 
        `<option value="${cat === 'All' ? 'all' : cat}">${cat}</option>`
    ).join('');

    // Populate scent filter
    const scents = ['All', ...new Set(products.map(p => p.scent))];
    scentFilter.innerHTML = scents.map(scent => 
        `<option value="${scent === 'All' ? 'all' : scent}">${scent}</option>`
    ).join('');

    // Filter event listeners
    categoryFilter.addEventListener('change', filterProducts);
    scentFilter.addEventListener('change', filterProducts);
}

// Filter products
function filterProducts() {
    const selectedCategory = categoryFilter.value;
    const selectedScent = scentFilter.value;

    let filteredProducts = products;

    if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
    }

    if (selectedScent !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.scent === selectedScent);
    }

    loadAllProducts(filteredProducts);
    
    // Show filter feedback
    if (filteredProducts.length === 0) {
        allProductsContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <span style="font-size: 4rem; display: block; margin-bottom: 20px;">🔍</span>
                <h3 style="margin-bottom: 12px;">No products found</h3>
                <p style="color: var(--text-light);">Try adjusting your filters</p>
            </div>
        `;
    }
}

// Setup navigation
function setupNavigation() {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });

    // Close mobile menu when clicking a link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Setup smooth scrolling
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#cart') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 80;
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Setup scroll effects
function setupScrollEffects() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Setup contact form
function setupContactForm() {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;

        // Simulate sending (in real app, this would send to server)
        setTimeout(() => {
            console.log('Form submitted:', data);
            showToast('Thank you for your message! We will get back to you soon.', 'success');
            this.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Setup newsletter form
function setupNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                showToast('Thank you for subscribing!', 'success');
                this.reset();
            }
        });
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    // Remove existing toasts
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create new toast
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Add loading animations
function addLoadingAnimations() {
    // Add stagger animation to elements
    const animateElements = document.querySelectorAll('.section-header, .about-text, .contact-form');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Keyframe for slideOutRight
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Log initialization
console.log('ParfumTaf website initialized successfully! 🎉');
console.log(`Loaded ${products.length} products`);