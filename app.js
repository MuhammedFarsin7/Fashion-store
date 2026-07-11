// Application State
let cart = [];
let currentUser = null;
let orders = [];
let activePage = 'home';
let activeFilter = 'all';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  loadLocalStorage();
  initEventListeners();
  initIntersectionObserver();
  updateCartBadge();
  
  // Render home page by default
  navigateToPage('home', true);
});

// Load persistent data from LocalStorage
function loadLocalStorage() {
  const savedCart = localStorage.getItem('layrich_cart');
  if (savedCart) cart = JSON.parse(savedCart);
  
  const savedUser = localStorage.getItem('layrich_user');
  if (savedUser) currentUser = JSON.parse(savedUser);
  
  const savedOrders = localStorage.getItem('layrich_orders');
  if (savedOrders) orders = JSON.parse(savedOrders);
}

// Save data to LocalStorage
function saveCart() {
  localStorage.setItem('layrich_cart', JSON.stringify(cart));
  updateCartBadge();
}

function saveOrders() {
  localStorage.setItem('layrich_orders', JSON.stringify(orders));
}

function saveUser(user) {
  currentUser = user;
  if (user) {
    localStorage.setItem('layrich_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('layrich_user');
  }
}

// Initialise Header & Global Interaction Listeners
function initEventListeners() {
  // Navigation links
  document.querySelectorAll('[data-page-target]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-page-target');
      navigateToPage(target);
      // Close mobile menu if open
      document.querySelector('header').classList.remove('nav-active');
    });
  });

  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      document.querySelector('header').classList.toggle('nav-active');
    });
  }

  // Drawers open/close
  document.getElementById('cart-btn').addEventListener('click', (e) => {
    e.preventDefault();
    openDrawer('cart-drawer');
  });

  document.getElementById('account-btn').addEventListener('click', (e) => {
    e.preventDefault();
    openAccountPortal();
  });

  document.querySelectorAll('.drawer-close-btn, .drawer-backdrop').forEach(el => {
    el.addEventListener('click', closeAllDrawers);
  });

  // Logo home navigation
  document.querySelector('.logo-zara').addEventListener('click', () => {
    navigateToPage('home');
  });

  // Checkout process
  document.getElementById('checkout-cta').addEventListener('click', handleCheckout);
}

// --- PORTALS & DRAWER CONTROLS ---
function openDrawer(drawerId) {
  closeAllDrawers();
  document.getElementById('drawer-backdrop').classList.add('active');
  document.getElementById(drawerId).classList.add('active');
  
  if (drawerId === 'cart-drawer') {
    renderCart();
  }
}

function closeAllDrawers() {
  document.getElementById('drawer-backdrop').classList.remove('active');
  document.querySelectorAll('.slide-drawer').forEach(d => d.classList.remove('active'));
}

// --- TRANSITIONS & PAGE ROUTING ---
function navigateToPage(pageId, isInitialLoad = false) {
  if (activePage === pageId && !isInitialLoad) return;
  
  // Sub-categories reset
  activeFilter = 'all';
  
  if (isInitialLoad) {
    switchDOMPage(pageId);
    return;
  }
  
  // Trigger split panel animation
  const transitionEl = document.getElementById('split-transition');
  transitionEl.classList.add('active');
  
  // Wipe screen, update DOM mid-way through animation
  setTimeout(() => {
    switchDOMPage(pageId);
  }, 500); // Matches the midpoint of split CSS transition
  
  // Open panels back up
  setTimeout(() => {
    transitionEl.classList.remove('active');
    // Reinitalize viewport triggers for newly loaded elements
    initIntersectionObserver();
  }, 1050);
}

function switchDOMPage(pageId) {
  activePage = pageId;
  
  // Update header active links
  document.querySelectorAll('[data-page-target]').forEach(link => {
    if (link.getAttribute('data-page-target') === pageId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
  
  // Switch visible sections
  document.querySelectorAll('.page-section').forEach(section => {
    if (section.id === `${pageId}-page`) {
      section.classList.add('active');
    } else {
      section.classList.remove('active');
    }
  });

  // Page Specific rendering
  if (pageId === 'ladies' || pageId === 'kids' || pageId === 'accessories' || pageId === 'sale') {
    renderCatalogPage(pageId);
  } else if (pageId === 'orders') {
    renderOrdersPage();
  }
  
  window.scrollTo(0, 0);
}

// --- CATALOG RENDERING ---
function renderCatalogPage(category) {
  const pageContainer = document.getElementById(`${category}-page`);
  
  // Standardise page titles
  let title = category;
  let subtitle = "Lay Rich premium minimalism";
  
  if (category === 'ladies') {
    title = "LADIES COLLECTION";
    subtitle = "Homely wears & casual aesthetics designed for comfort";
  } else if (category === 'kids') {
    title = "KIDS COLLECTION";
    subtitle = "Playtime garments & essentials for boys and girls";
  } else if (category === 'accessories') {
    title = "ACCESSORIES";
    subtitle = "Complement your minimalist look with crafted accents";
  } else if (category === 'sale') {
    title = "SPECIAL OFFERS";
    subtitle = "Quality clothing at cheap and good prices";
  }

  // Generate Catalog Layout HTML
  pageContainer.innerHTML = `
    <div class="catalog-layout">
      <div class="catalog-title-wrapper">
        <h1 class="catalog-title">${title}</h1>
        <p class="catalog-subtitle">${subtitle}</p>
      </div>
      
      <div class="filter-tabs" id="${category}-filters"></div>
      
      <div class="product-grid" id="${category}-grid"></div>
    </div>
  `;

  renderFilters(category);
  renderProductGrid(category);
}

// Get subcategories dynamically from data
function renderFilters(category) {
  const filterContainer = document.getElementById(`${category}-filters`);
  let items = PRODUCTS;
  if (category === 'sale') {
    items = PRODUCTS.filter(p => p.isSale);
  } else {
    items = PRODUCTS.filter(p => p.category === category);
  }
  
  // Extract unique subcategories
  const subcategories = ['all', ...new Set(items.map(p => p.subcategory))];
  
  filterContainer.innerHTML = subcategories.map(sub => `
    <button class="filter-tab ${activeFilter === sub ? 'active' : ''}" data-filter="${sub}">
      ${sub}
    </button>
  `).join('');

  // Add filters click event
  filterContainer.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter');
      
      // Update UI active tab state
      filterContainer.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      renderProductGrid(category);
    });
  });
}

function renderProductGrid(category) {
  const gridContainer = document.getElementById(`${category}-grid`);
  let items = PRODUCTS;
  
  if (category === 'sale') {
    items = PRODUCTS.filter(p => p.isSale);
  } else {
    items = PRODUCTS.filter(p => p.category === category);
  }
  
  // Filter by subcategory
  if (activeFilter !== 'all') {
    items = items.filter(p => p.subcategory === activeFilter);
  }
  
  if (items.length === 0) {
    gridContainer.innerHTML = `<div class="empty-cart-state" style="grid-column: 1/-1;"><p>No items found in this section.</p></div>`;
    return;
  }

  gridContainer.innerHTML = items.map((product, index) => {
    const originalPriceHTML = product.isSale ? `<span class="original-price">$${product.price.toFixed(2)}</span>` : '';
    const currentPriceHTML = product.isSale 
      ? `<span class="discounted-price">$${product.salePrice.toFixed(2)}</span>` 
      : `<span>$${product.price.toFixed(2)}</span>`;
      
    const badgeHTML = product.isSale 
      ? `<div class="product-badge sale">SALE</div>` 
      : product.tag 
        ? `<div class="product-badge">${product.tag}</div>` 
        : '';

    return `
      <div class="product-card" style="animation-delay: ${index * 0.05}s">
        <div class="product-img-wrapper">
          ${badgeHTML}
          <img class="product-card-img" src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="quick-add-btn" onclick="addToCart('${product.id}')">Quick Add</div>
        </div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-pricing">
          ${currentPriceHTML}
          ${originalPriceHTML}
        </div>
      </div>
    `;
  }).join('');

  // Setup observer for reveals
  setTimeout(() => {
    document.querySelectorAll('.product-card').forEach(card => {
      card.classList.add('revealed');
    });
  }, 50);
}

// --- CART INTERACTIVES ---
window.addToCart = function(productId) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  saveCart();
  
  // Show added confirmation & open cart drawer
  openDrawer('cart-drawer');
};

function updateCartBadge() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const countBadge = document.querySelector('.cart-count');
  if (countBadge) {
    countBadge.textContent = totalItems;
    countBadge.style.display = totalItems > 0 ? 'flex' : 'none';
  }
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const footerArea = document.getElementById('cart-footer');
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-state">
        <div class="empty-cart-icon">∅</div>
        <div class="empty-cart-text">Your shopping cart is empty</div>
      </div>
    `;
    footerArea.style.display = 'none';
    return;
  }
  
  footerArea.style.display = 'block';
  let total = 0;

  container.innerHTML = cart.map(cartItem => {
    const product = PRODUCTS.find(p => p.id === cartItem.id);
    if (!product) return '';
    
    const price = product.isSale ? product.salePrice : product.price;
    const subTotal = price * cartItem.quantity;
    total += subTotal;

    return `
      <div class="cart-item">
        <img class="cart-item-img" src="${product.image}" alt="${product.name}">
        <div class="cart-item-info">
          <h4 class="cart-item-title">${product.name}</h4>
          <p class="cart-item-price">$${price.toFixed(2)}</p>
          <div class="cart-item-controls">
            <div class="quantity-selector">
              <button class="qty-btn" onclick="updateQty('${product.id}', -1)">-</button>
              <span class="qty-value">${cartItem.quantity}</span>
              <button class="qty-btn" onclick="updateQty('${product.id}', 1)">+</button>
            </div>
            <span class="cart-item-remove" onclick="removeCartItem('${product.id}')">Remove</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('cart-total-price').textContent = `$${total.toFixed(2)}`;
}

window.updateQty = function(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;
  
  item.quantity += change;
  if (item.quantity <= 0) {
    removeCartItem(productId);
  } else {
    saveCart();
    renderCart();
  }
};

window.removeCartItem = function(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
};

// --- H&M-INSPIRED USER PORTAL & LOGIN FLOW ---
function openAccountPortal() {
  if (currentUser) {
    // Already logged in - render Account management
    renderUserAccountPanel();
    openDrawer('account-drawer');
  } else {
    // Prompt login
    renderLoginForm();
    openDrawer('account-drawer');
  }
}

function renderLoginForm() {
  const container = document.getElementById('account-drawer-content');
  container.innerHTML = `
    <div class="login-form-group">
      <h3 class="user-welcome-title" style="margin-bottom:10px;">Sign In</h3>
      <p style="font-size:12px; color:var(--text-medium); margin-bottom:20px;">
        Sign in to check out quickly and trace your orders.
      </p>
      
      <div class="input-wrapper">
        <label class="input-label" for="login-identifier">Email address or Phone number</label>
        <input class="form-input" id="login-identifier" type="text" placeholder="name@domain.com or +123456789">
        <p class="login-hint">We will send a 4-digit code to verify your profile.</p>
      </div>
      
      <button class="primary-btn" onclick="handleSendOTP()">Continue</button>
      
      <div class="login-divider">or</div>
      <button class="secondary-btn" onclick="handleGuestCheckout()">Continue as Guest</button>
    </div>
  `;
}

window.handleSendOTP = function() {
  const identifier = document.getElementById('login-identifier').value.trim();
  if (!identifier) {
    alert("Please enter a valid email or phone number.");
    return;
  }
  
  // Simulated OTP sending
  const container = document.getElementById('account-drawer-content');
  container.innerHTML = `
    <div class="login-form-group">
      <h3 class="user-welcome-title" style="margin-bottom:10px;">Enter Code</h3>
      <p style="font-size:12px; color:var(--text-medium); margin-bottom:10px;">
        We sent a verification code to <strong>${identifier}</strong>.
      </p>
      
      <div class="otp-container">
        <input class="otp-box" type="text" maxlength="1" onkeyup="moveOTPFocus(this, 'otp2')" id="otp1">
        <input class="otp-box" type="text" maxlength="1" onkeyup="moveOTPFocus(this, 'otp3')" id="otp2">
        <input class="otp-box" type="text" maxlength="1" onkeyup="moveOTPFocus(this, 'otp4')" id="otp3">
        <input class="otp-box" type="text" maxlength="1" id="otp4">
      </div>
      
      <p class="login-hint" style="text-align:center; margin-bottom:20px;">Simulated code is <strong>1234</strong></p>
      
      <button class="primary-btn" onclick="handleVerifyOTP('${identifier}')">Verify & Sign In</button>
      <button class="secondary-btn" onclick="renderLoginForm()">Go Back</button>
    </div>
  `;
  
  // Set focus on first OTP field
  setTimeout(() => {
    document.getElementById('otp1').focus();
  }, 100);
};

window.moveOTPFocus = function(current, nextFieldId) {
  if (current.value.length === 1) {
    document.getElementById(nextFieldId).focus();
  }
};

window.handleVerifyOTP = function(identifier) {
  const o1 = document.getElementById('otp1').value;
  const o2 = document.getElementById('otp2').value;
  const o3 = document.getElementById('otp3').value;
  const o4 = document.getElementById('otp4').value;
  
  const enteredCode = o1 + o2 + o3 + o4;
  
  if (enteredCode === "1234" || enteredCode.length === 4) { // Accept dummy 1234 or any 4 digit
    const username = identifier.split('@')[0];
    saveUser({
      emailOrPhone: identifier,
      name: username.charAt(0).toUpperCase() + username.slice(1)
    });
    renderUserAccountPanel();
    
    // Check if there was a checkout block waiting
    if (localStorage.getItem('checkout_pending') === 'true') {
      localStorage.removeItem('checkout_pending');
      closeAllDrawers();
      handleCheckout(); // Try checking out again
    }
  } else {
    alert("Invalid code. Please enter the simulated code '1234'.");
  }
};

window.handleGuestCheckout = function() {
  saveUser({
    emailOrPhone: 'Guest User',
    name: 'Guest'
  });
  renderUserAccountPanel();
  
  if (localStorage.getItem('checkout_pending') === 'true') {
    localStorage.removeItem('checkout_pending');
    closeAllDrawers();
    handleCheckout();
  }
};

function renderUserAccountPanel() {
  const container = document.getElementById('account-drawer-content');
  container.innerHTML = `
    <div class="user-panel">
      <div>
        <h3 class="user-welcome-title">Hi, ${currentUser.name}!</h3>
        <p class="user-subtitle">Active session: ${currentUser.emailOrPhone}</p>
      </div>
      
      <div class="account-menu">
        <div class="account-menu-link" onclick="closeAllDrawers(); navigateToPage('orders');">
          <span>My Orders</span>
          <span>→</span>
        </div>
        <div class="account-menu-link" onclick="closeAllDrawers(); navigateToPage('home');">
          <span>Main Homepage</span>
          <span>→</span>
        </div>
      </div>
      
      <button class="secondary-btn" onclick="handleSignOut()">Sign Out</button>
    </div>
  `;
}

window.handleSignOut = function() {
  saveUser(null);
  renderLoginForm();
};

// --- CHECKOUT & ORDER HISTORY ---
function handleCheckout() {
  if (cart.length === 0) return;
  
  // H&M login enforcement checkout
  if (!currentUser) {
    localStorage.setItem('checkout_pending', 'true');
    closeAllDrawers();
    alert("Please sign in or continue as Guest to finalize your order.");
    openAccountPortal();
    return;
  }

  // Place order
  const newOrderId = 'LR-' + Math.floor(100000 + Math.random() * 900000);
  const total = cart.reduce((sum, cartItem) => {
    const product = PRODUCTS.find(p => p.id === cartItem.id);
    const price = product.isSale ? product.salePrice : product.price;
    return sum + (price * cartItem.quantity);
  }, 0);
  
  const orderDetails = {
    id: newOrderId,
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    total: total,
    status: 'Processing',
    items: cart.map(cartItem => {
      const product = PRODUCTS.find(p => p.id === cartItem.id);
      return {
        id: cartItem.id,
        name: product.name,
        qty: cartItem.quantity,
        price: product.isSale ? product.salePrice : product.price,
        image: product.image
      };
    })
  };

  orders.unshift(orderDetails); // Add to beginning of history
  saveOrders();
  
  // Clear cart
  cart = [];
  saveCart();
  
  closeAllDrawers();
  
  // Visual success feedback before transition
  alert(`Thank you for your order! Order ID: ${newOrderId} has been created.`);
  
  // Redirect to orders panel
  navigateToPage('orders');
}

// --- ORDERS LIST RENDERING ---
function renderOrdersPage() {
  const container = document.getElementById('orders-page');
  
  if (orders.length === 0) {
    container.innerHTML = `
      <div class="orders-layout">
        <div class="no-orders-state">
          <h2 class="no-orders-title">No Orders Placed</h2>
          <p class="no-orders-text">You haven't ordered anything yet. Browse our collections and place your first purchase!</p>
          <button class="primary-btn" onclick="navigateToPage('ladies')">Shop Ladies Wear</button>
        </div>
      </div>
    `;
    return;
  }

  const ordersHTML = orders.map(order => {
    const itemsHTML = order.items.map(item => `
      <div class="order-item-row">
        <img class="order-item-thumb" src="${item.image}" alt="${item.name}">
        <div class="order-item-details">
          <h4 class="order-item-name">${item.name}</h4>
          <p class="order-item-qty">Qty: ${item.qty} &bull; $${item.price.toFixed(2)} each</p>
        </div>
        <p class="order-item-price">$${(item.price * item.qty).toFixed(2)}</p>
      </div>
    `).join('');

    return `
      <div class="order-card">
        <div class="order-header">
          <div class="order-header-info">
            <div>
              <p class="order-header-label">Order Number</p>
              <p class="order-header-val">#${order.id}</p>
            </div>
            <div>
              <p class="order-header-label">Date Placed</p>
              <p class="order-header-val">${order.date}</p>
            </div>
            <div>
              <p class="order-header-label">Total Amount</p>
              <p class="order-header-val">$${order.total.toFixed(2)}</p>
            </div>
          </div>
          <div>
            <span class="order-status-badge">Status: ${order.status}</span>
          </div>
        </div>
        <div class="order-items">
          ${itemsHTML}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="orders-layout">
      <div class="catalog-title-wrapper">
        <h1 class="catalog-title">Your Order History</h1>
        <p class="catalog-subtitle">Trace tracking numbers and purchase records</p>
      </div>
      <div style="margin-top: 40px;">
        ${ordersHTML}
      </div>
    </div>
  `;
}

// --- INTERSECTION OBSERVER FOR FADE-IN TRANSITIONS ---
let observer;
function initIntersectionObserver() {
  if (observer) {
    observer.disconnect();
  }
  
  const options = {
    threshold: 0.05,
    rootMargin: "0px 0px -50px 0px"
  };

  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Trigger once
      }
    });
  }, options);

  // Bind to cards and visual blocks
  document.querySelectorAll('.product-card, .hero-content, .hero-image-area').forEach(el => {
    observer.observe(el);
  });
}
