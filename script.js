// Mock Products Data
const products = [
    {
        id: 1,
        name: "Baggy Jeans Jalisco Celeste",
        price: 32500,
        image: "https://images.weserv.nl/?url=https://www.instagram.com/p/DUQt3mCEZVg/media/?size=l",
        category: "Jeans",
        badge: "Nuevo"
    },
    {
        id: 2,
        name: "New Baggy Gooco",
        price: 24900,
        image: "https://images.weserv.nl/?url=https://www.instagram.com/p/DXFUDVAlRaN/media/?size=l",
        category: "Remeras",
        badge: "Más Vendido"
    },
    {
        id: 3,
        name: "Catsuit Premium Negro",
        price: 45000,
        image: "https://images.weserv.nl/?url=https://www.instagram.com/p/DR-Gw1hEfB1/media/?size=l",
        category: "Conjuntos",
        badge: "Top Trend"
    },
    {
        id: 4,
        name: "Baggy Matizado Rígido",
        price: 32500,
        image: "https://images.weserv.nl/?url=https://www.instagram.com/p/DIcItU8vAb3/media/?size=l",
        category: "Jeans",
        badge: "Premium Denim"
    },
    {
        id: 5,
        name: "Oversize Urban Style",
        price: 18900,
        image: "https://images.weserv.nl/?url=https://www.instagram.com/p/DXb5NVkkog0/media/?size=l",
        category: "Remeras",
        badge: "Oferta"
    },
    {
        id: 6,
        name: "Conjunto Sport Street",
        price: 42000,
        image: "https://images.weserv.nl/?url=https://www.instagram.com/p/DR-Gw1hEfB1/media/?size=l",
        category: "Conjuntos",
        badge: ""
    }
];

// State
let cart = [];

// DOM Elements
const productContainer = document.getElementById('product-container');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsContainer = document.getElementById('cart-items');
const cartOpen = document.getElementById('cart-open');
const cartClose = document.getElementById('cart-close');
const overlay = document.getElementById('overlay');
const cartCount = document.querySelector('.cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const header = document.getElementById('header');
const mobileMenu = document.getElementById('mobile-menu');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCart();
});

// Render Products
function renderProducts() {
    productContainer.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image-container">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="product-price">${product.price.toLocaleString()}</p>
                <button class="quick-add" onclick="addToCart(${product.id})">Añadir al Carrito</button>
            </div>
        </div>
    `).join('');
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateCart() {
    // Update count icon
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Render items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Tu carrito está vacío</p>';
        cartTotalPrice.textContent = '$0';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toLocaleString()} x ${item.quantity}</p>
                    <span class="cart-item-remove" onclick="removeFromCart(${item.id})">Eliminar</span>
                </div>
            </div>
        `).join('');

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalPrice.textContent = `$${total.toLocaleString()}`;
    }
}

// UI Controls
function openCart() {
    cartDrawer.classList.add('active');
    overlay.classList.add('active');
}

function closeCart() {
    cartDrawer.classList.remove('active');
    overlay.classList.remove('active');
}

cartOpen.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

// Header Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Checkout via WhatsApp
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    let message = "¡Hola! Me gustaría comprar los siguientes productos:\n\n";
    cart.forEach(item => {
        message += `- ${item.name} (${item.quantity} unidades): $${(item.price * item.quantity).toLocaleString()}\n`;
    });
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\n*Total: $${total.toLocaleString()}*`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5491112345678?text=${encodedMessage}`, '_blank');
});

// Mobile Menu Toggle
mobileMenu.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
    
    // Change icon based on state
    const icon = mobileMenu.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.remove('active');
        const icon = mobileMenu.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});
