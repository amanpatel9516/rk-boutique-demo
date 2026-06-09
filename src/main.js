import './style.css';
import { 
  categories, 
  products, 
  reviews, 
  ownerMetrics, 
  initialLeads, 
  initialOrders, 
  marketingCampaigns 
} from './data.js';
import { 
  renderRevenueChart, 
  renderTrafficChart, 
  renderLeadsGrowthChart 
} from './admin-charts.js';
import { setupChatbot } from './ai-assistant.js';

// --- STATE MANAGEMENT ---
const state = {
  viewMode: 'customer', // 'customer' or 'owner'
  activeCustomerTab: 'orders',
  activeAdminTab: 'analytics',
  cart: JSON.parse(localStorage.getItem('rk_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('rk_wishlist')) || [],
  leads: JSON.parse(localStorage.getItem('rk_leads')) || initialLeads,
  orders: JSON.parse(localStorage.getItem('rk_orders')) || initialOrders,
  selectedProductSize: 'M',
  leadCaptured: localStorage.getItem('rk_lead_captured') === 'true'
};

// --- CONFIG & CONSTANTS ---
const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1600',
  'https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?auto=format&fit=crop&q=80&w=1600',
  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1600'
];

const INSTAGRAM_POSTS = [
  { img: 'https://images.unsplash.com/photo-1561414927-6d86591d0c4f?auto=format&fit=crop&q=80&w=400', label: 'Cotton Coll', likes: '1.2K', reels: false },
  { img: 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&q=80&w=400', label: 'Short Kurti', likes: '890', reels: true },
  { img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=400', label: 'Happy Customers', likes: '2.4K', reels: false },
  { img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=400', label: 'Jumpsuits', likes: '710', reels: true },
  { img: 'https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?auto=format&fit=crop&q=80&w=400', label: 'Sharara Set', likes: '3.1K', reels: false }
];

// --- APP INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  // 1. Hide Premium Loading Screen
  setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    if (loader) {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 800);
    }
  }, 1000);

  // 2. Setup Sticky Header
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Setup Hero Carousel
  initHeroCarousel();

  // 4. Setup Routing / View Switching Action Listeners
  initViewSwitchers();

  // 5. Setup Floating Modals & CRM Lead popup
  initPopups();

  // 6. Setup Chatbot Stylist
  setupChatbot();

  // 7. Render initial customer storefront
  renderStorefront();

  // 8. Update Cart / Wishlist badges
  updateBadges();

  // 9. Attach global helper for scrolling
  window.scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // 10. Auto-trigger Lead Capture Popup after 4 seconds for storefront view
  if (!state.leadCaptured) {
    setTimeout(() => {
      if (state.viewMode === 'customer') {
        openPopup('lead-capture-popup');
      }
    }, 4000);
  }

  // 11. Initial Lucide icons create
  lucide.createIcons();

  // 12. Initialize Fake Live Activity Popups
  initFakeLiveActivityPopups();

  // 13. Setup Onboarding Interactive Tour
  setupDemoTour();
});

// --- HERO CAROUSEL ROTATION ---
function initHeroCarousel() {
  const container = document.getElementById('hero-carousel');
  if (!container) return;

  HERO_IMAGES.forEach((src, index) => {
    const slide = document.createElement('div');
    slide.className = `hero-slide ${index === 0 ? 'active' : ''}`;
    slide.style.backgroundImage = `url('${src}')`;
    container.appendChild(slide);
  });

  let currentSlide = 0;
  setInterval(() => {
    const slides = container.querySelectorAll('.hero-slide');
    if (!slides.length) return;
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }, 5000);
}

// --- DUAL-VIEW ROUTER CONTROLLER ---
function initViewSwitchers() {
  const customerBtn = document.getElementById('view-customer-btn');
  const ownerBtn = document.getElementById('view-owner-btn');
  const floatCustomerBtn = document.getElementById('float-customer-btn');
  const floatOwnerBtn = document.getElementById('float-owner-btn');
  const logoLink = document.getElementById('logo-link');
  const footerAdminLink = document.getElementById('footer-admin-link');

  const mobileHomeBtn = document.getElementById('mobile-home-btn');
  const mobileShopBtn = document.getElementById('mobile-shop-btn');
  const mobileProfileBtn = document.getElementById('mobile-profile-btn');
  const mobileAdminBtn = document.getElementById('mobile-admin-btn');

  // Handle Header Button Clicks
  customerBtn.addEventListener('click', () => switchView('customer'));
  ownerBtn.addEventListener('click', () => switchView('owner'));
  
  // Handle Floating Widget clicks (highly visible on mobile)
  if (floatCustomerBtn) floatCustomerBtn.addEventListener('click', () => switchView('customer'));
  if (floatOwnerBtn) floatOwnerBtn.addEventListener('click', () => switchView('owner'));

  logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('customer');
    window.scrollToSection('home-section');
  });
  if (footerAdminLink) {
    footerAdminLink.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('owner');
      window.scrollTo(0, 0);
    });
  }

  // Mobile Bottom Nav Handles
  if (mobileHomeBtn) {
    mobileHomeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('customer');
      window.scrollToSection('home-section');
      updateMobileNavActive(mobileHomeBtn);
    });
  }
  if (mobileShopBtn) {
    mobileShopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('customer');
      window.scrollToSection('best-sellers');
      updateMobileNavActive(mobileShopBtn);
    });
  }
  if (mobileProfileBtn) {
    mobileProfileBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('customer-dashboard');
      updateMobileNavActive(mobileProfileBtn);
    });
  }
  if (mobileAdminBtn) {
    mobileAdminBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('owner');
      updateMobileNavActive(mobileAdminBtn);
    });
  }

  // Initial Menu Render
  renderNavMenu();
}

function updateMobileNavActive(activeBtn) {
  document.querySelectorAll('.mobile-nav-item').forEach(btn => btn.classList.remove('active'));
  activeBtn.classList.add('active');
}

function switchView(mode) {
  state.viewMode = mode;
  
  // Hide all main content panels
  document.getElementById('customer-view-panel').classList.remove('active');
  document.getElementById('customer-dashboard-panel').classList.remove('active');
  document.getElementById('owner-dashboard-panel').classList.remove('active');

  const customerBtn = document.getElementById('view-customer-btn');
  const ownerBtn = document.getElementById('view-owner-btn');
  const floatCustomerBtn = document.getElementById('float-customer-btn');
  const floatOwnerBtn = document.getElementById('float-owner-btn');
  const storeUtilities = document.querySelector('.header-storefront-utilities');

  // Activate header buttons style
  customerBtn.classList.remove('active');
  ownerBtn.classList.remove('active', 'active-owner');
  if (floatCustomerBtn) floatCustomerBtn.classList.remove('active');
  if (floatOwnerBtn) floatOwnerBtn.classList.remove('active');

  if (mode === 'customer') {
    document.getElementById('customer-view-panel').classList.add('active');
    customerBtn.classList.add('active');
    if (floatCustomerBtn) floatCustomerBtn.classList.add('active');
    if (storeUtilities) storeUtilities.style.display = 'flex';
    renderNavMenu();
  } else if (mode === 'customer-dashboard') {
    document.getElementById('customer-dashboard-panel').classList.add('active');
    customerBtn.classList.add('active');
    if (floatCustomerBtn) floatCustomerBtn.classList.add('active');
    if (storeUtilities) storeUtilities.style.display = 'flex';
    renderCustomerDashboard();
    renderNavMenu();
  } else if (mode === 'owner') {
    document.getElementById('owner-dashboard-panel').classList.add('active');
    ownerBtn.classList.add('active', 'active-owner');
    if (floatOwnerBtn) floatOwnerBtn.classList.add('active');
    if (storeUtilities) storeUtilities.style.display = 'none';
    renderOwnerDashboard();
    renderNavMenu();
  }

  // Sync Mobile Nav highlight if needed
  const mobileHome = document.getElementById('mobile-home-btn');
  const mobileProfile = document.getElementById('mobile-profile-btn');
  const mobileAdmin = document.getElementById('mobile-admin-btn');
  
  if (mode === 'customer' && mobileHome) updateMobileNavActive(mobileHome);
  if (mode === 'customer-dashboard' && mobileProfile) updateMobileNavActive(mobileProfile);
  if (mode === 'owner' && mobileAdmin) updateMobileNavActive(mobileAdmin);

  // Sync Floating Switcher highlight
  const floatSwitchWidget = document.getElementById('floating-view-switcher');
  if (floatSwitchWidget) {
    if (mode === 'owner') {
      floatCustomerBtn.classList.remove('active');
      floatOwnerBtn.classList.add('active');
    } else {
      floatCustomerBtn.classList.add('active');
      floatOwnerBtn.classList.remove('active');
    }
  }

  // Redo Lucide Icons
  lucide.createIcons();
  
  // Scroll to top
  window.scrollTo(0, 0);
}

// --- HEADER DYNAMIC NAVIGATION ---
function renderNavMenu() {
  const menu = document.getElementById('navigation-menu');
  if (!menu) return;
  menu.innerHTML = '';

  if (state.viewMode === 'owner') {
    // Owner view links
    const tabs = [
      { id: 'analytics', label: 'Analytics', icon: 'bar-chart-2' },
      { id: 'crm', label: 'Leads CRM', icon: 'users' },
      { id: 'orders', label: 'Orders', icon: 'shopping-bag' },
      { id: 'campaigns', label: 'Campaigns', icon: 'message-square' },
      { id: 'growth-potential', label: 'Business Growth Potential 🔥', icon: 'trending-up' }
    ];

    tabs.forEach(tab => {
      const a = document.createElement('a');
      a.href = '#';
      a.className = state.activeAdminTab === tab.id ? 'active' : '';
      a.innerHTML = `<i data-lucide="${tab.icon}" style="width: 12px; height: 12px; display: inline; vertical-align: middle; margin-right: 4px;"></i> ${tab.label}`;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        switchAdminTab(tab.id);
      });
      menu.appendChild(a);
    });
  } else {
    // Storefront links
    const links = [
      { label: 'Home', section: 'home-section' },
      { label: 'Collections', section: 'collections-section' },
      { label: 'New Arrivals', section: 'best-sellers' },
      { label: 'About', section: 'about-section' },
      { label: 'Visit Store', section: 'visit-store' }
    ];

    links.forEach(link => {
      const a = document.createElement('a');
      a.href = '#';
      a.textContent = link.label;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        if (state.viewMode !== 'customer') {
          switchView('customer');
        }
        setTimeout(() => window.scrollToSection(link.section), 50);
      });
      menu.appendChild(a);
    });
  }
}

function switchAdminTab(tabId) {
  state.activeAdminTab = tabId;
  
  // Update header nav active highlight
  document.querySelectorAll('#navigation-menu a').forEach((a, idx) => {
    const tabs = ['analytics', 'crm', 'orders', 'campaigns', 'growth-potential'];
    if (tabs[idx] === tabId) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });

  // Update Owner Tab Header Active Style
  document.querySelectorAll('.admin-nav-btn').forEach(btn => {
    if (btn.getAttribute('data-admin-tab') === tabId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Show active page
  document.querySelectorAll('.admin-subpage').forEach(page => page.classList.remove('active'));
  
  if (tabId === 'analytics') {
    document.getElementById('admin-analytics-page').classList.add('active');
    renderCharts();
  } else if (tabId === 'crm') {
    document.getElementById('admin-crm-page').classList.add('active');
    renderCRMLeadsTable();
  } else if (tabId === 'orders') {
    document.getElementById('admin-orders-page').classList.add('active');
    renderAdminOrdersTable();
  } else if (tabId === 'campaigns') {
    document.getElementById('admin-campaigns-page').classList.add('active');
    renderAdminCampaigns();
  } else if (tabId === 'growth-potential') {
    document.getElementById('admin-growth-potential-page').classList.add('active');
  }

  lucide.createIcons();
}

// Attach subpage tab switching in owner dashboard
document.querySelectorAll('.admin-nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    switchAdminTab(btn.getAttribute('data-admin-tab'));
  });
});

// --- RENDER CUSTOMER STOREFRONT ---
function renderStorefront() {
  // 1. Featured Collections
  const collectionsContainer = document.getElementById('featured-collections-container');
  if (collectionsContainer) {
    collectionsContainer.innerHTML = '';
    categories.forEach(cat => {
      const card = document.createElement('div');
      card.className = 'collection-card';
      card.innerHTML = `
        <img src="${cat.image}" class="collection-img" alt="${cat.name}" loading="lazy"/>
        <div class="collection-overlay">
          <h3>${cat.name}</h3>
          <p>${cat.description}</p>
          <a href="#" class="shop-collection-link">Shop Collection <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i></a>
        </div>
      `;
      card.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollToSection('best-sellers');
      });
      collectionsContainer.appendChild(card);
    });
  }

  // 2. Best Sellers
  const sellersContainer = document.getElementById('bestsellers-container');
  if (sellersContainer) {
    sellersContainer.innerHTML = '';
    products.forEach(prod => {
      const card = document.createElement('div');
      card.className = 'product-card';
      const isWishlisted = state.wishlist.includes(prod.id);
      
      const discountPct = Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100);

      card.innerHTML = `
        ${prod.isBestseller ? `<span class="product-card-badge">Best Seller</span>` : ''}
        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-product-id="${prod.id}">
          <i data-lucide="heart" style="width: 18px; height: 18px; fill: ${isWishlisted ? '#E02424' : 'none'}"></i>
        </button>
        <div class="product-card-img-wrap" onclick="openProductModal('${prod.id}')">
          <img src="${prod.images[0]}" class="product-card-img" alt="${prod.title}" loading="lazy"/>
          <div class="product-card-actions">
            <button class="product-card-action-btn btn-quickview" data-product-id="${prod.id}">
              <i data-lucide="eye" style="width: 14px; height: 14px;"></i> Quick View
            </button>
            <button class="product-card-action-btn btn-addcart" data-product-id="${prod.id}">
              <i data-lucide="shopping-cart" style="width: 14px; height: 14px;"></i> Add To Cart
            </button>
          </div>
        </div>
        <div class="product-card-info">
          <span class="product-card-category">${categories.find(c => c.id === prod.category)?.name || ''}</span>
          <h4 class="product-card-title" onclick="openProductModal('${prod.id}')" style="cursor:pointer;">${prod.title}</h4>
          <div class="product-card-price-wrap">
            <span class="price-current">₹${prod.price.toLocaleString('en-IN')}</span>
            <span class="price-original">₹${prod.originalPrice.toLocaleString('en-IN')}</span>
            <span class="price-discount">${discountPct}% OFF</span>
          </div>
          <button class="product-card-order-whatsapp-btn btn-whatsapp-checkout" data-product-id="${prod.id}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="margin-right:2px;"><path d="M12.031 6c-3.314 0-6 2.686-6 6 0 1.254.387 2.418 1.05 3.38l-1.05 3.12 3.203-1.026C10.158 17.794 11.066 18 12.031 18c3.314 0 6-2.686 6-6s-2.686-6-6-6zm4.184 8.784c-.18.514-.88.943-1.42 1.01-.486.06-1.12.074-1.79-.137-.41-.129-.93-.33-1.545-.6-2.62-1.144-4.32-3.83-4.45-4.004-.13-.174-1.05-1.407-1.05-2.686 0-1.28.66-1.91.896-2.15.236-.24.515-.3.687-.3.17 0 .344.004.493.012.15.008.35-.05.547.42.203.486.69 1.68.75 1.8.06.12.1.26.015.426-.08.17-.126.278-.25.425-.12.147-.26.326-.37.44-.12.12-.246.25-.103.493.14.24.63.1.033.44.823 1.265 1.503 1.942 2.326 2.316.24.11.48.163.665.07.185-.09.802-.93.916-1.25.115-.32.23-.27.394-.21.164.06 1.04.49 1.22.58.18.09.3.136.344.214.045.078.045.45-.136.963z"/></svg>
            WhatsApp Order
          </button>
        </div>
      `;

      // Event Listeners for actions
      card.querySelector('.wishlist-btn').addEventListener('click', (e) => {
        toggleWishlist(prod.id, e.currentTarget);
      });
      card.querySelector('.btn-quickview').addEventListener('click', () => {
        openProductModal(prod.id);
      });
      card.querySelector('.btn-addcart').addEventListener('click', () => {
        addToCart(prod.id, 'M');
      });
      card.querySelector('.btn-whatsapp-checkout').addEventListener('click', () => {
        orderOnWhatsApp(prod.id, 'M');
      });

      sellersContainer.appendChild(card);
    });
  }

  // 3. Instagram Feed
  const instaContainer = document.getElementById('instagram-feed-container');
  if (instaContainer) {
    instaContainer.innerHTML = '';
    INSTAGRAM_POSTS.forEach(post => {
      const card = document.createElement('div');
      card.className = 'insta-card';
      card.innerHTML = `
        <img src="${post.img}" class="insta-img" alt="${post.label}" loading="lazy"/>
        <div class="insta-hover-overlay">
          <i data-lucide="${post.reels ? 'play' : 'instagram'}" style="width: 24px; height: 24px; margin-bottom: 8px;"></i>
          <span class="insta-stats">${post.likes} Likes</span>
          <span class="insta-text">${post.label}</span>
        </div>
      `;
      instaContainer.appendChild(card);
    });
  }

  // 4. Reviews Feed
  const reviewsContainer = document.getElementById('reviews-feed-container');
  if (reviewsContainer) {
    reviewsContainer.innerHTML = '';
    reviews.forEach(rev => {
      const card = document.createElement('div');
      card.className = 'review-card';
      
      let starsHtml = '';
      for (let i = 0; i < rev.rating; i++) {
        starsHtml += `<i data-lucide="star" style="width:14px; height:14px; fill:var(--gold-accent); display:inline;"></i> `;
      }

      card.innerHTML = `
        <div>
          <div class="review-stars">${starsHtml}</div>
          <p class="review-text">"${rev.text}"</p>
        </div>
        <div>
          <div class="review-author">${rev.name}</div>
          <div class="review-city">${rev.city}</div>
        </div>
      `;
      reviewsContainer.appendChild(card);
    });
  }
}

// --- POPUPS & INTERACTIVE MODALS ---
function initPopups() {
  const modalClose = document.getElementById('modal-close-btn');
  const modal = document.getElementById('product-detail-modal');
  const popupClose = document.getElementById('popup-close-btn');
  const popup = document.getElementById('lead-capture-popup');
  const leadForm = document.getElementById('lead-capture-form');

  // Close Product Modal
  if (modalClose && modal) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
    });
    // Click outside modal closes it
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  // Close Lead capture popup
  if (popupClose && popup) {
    popupClose.addEventListener('click', () => {
      popup.classList.remove('active');
    });
    popup.addEventListener('click', (e) => {
      if (e.target === popup) {
        popup.classList.remove('active');
      }
    });
  }

  // Submit Lead Capture
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const newLead = {
        id: 'lead-' + Date.now(),
        name: document.getElementById('lead-name').value,
        phone: document.getElementById('lead-phone').value,
        email: document.getElementById('lead-email').value,
        category: document.getElementById('lead-category').value,
        timestamp: new Date().toISOString(),
        status: 'Interested',
        source: 'Lead Popup'
      };

      // Add to state and save
      state.leads.unshift(newLead);
      localStorage.setItem('rk_leads', JSON.stringify(state.leads));
      state.leadCaptured = true;
      localStorage.setItem('rk_lead_captured', 'true');

      // Add a simulation checkout trigger reward
      const points = 100;
      showToast(`Discount Coupon Generated! Code: RKFIRST10. 100 Reward Points added.`);
      
      // Hide popup
      closePopup('lead-capture-popup');

      // Update CRM Badges and Tables instantly
      updateBadges();

      // Trigger automatic simulation
      simulateCRMUpdateNotification();
    });
  }

  // Register simulation button in CRM leads panel
  const simulateBtn = document.getElementById('btn-simulate-crm-lead');
  if (simulateBtn) {
    simulateBtn.addEventListener('click', () => {
      const mockNames = ['Ananya Sen', 'Pooja Hegde', 'Meghana Rao', 'Kriti Sanon', 'Deepika P.'];
      const mockPhone = '98' + Math.floor(10000000 + Math.random() * 90000000);
      const mockEmail = mockNames[Math.floor(Math.random() * mockNames.length)].toLowerCase().replace(' ', '.') + '@gmail.com';
      const mockCats = ['sharara-sets', 'designer-kurtis', 'indo-western', 'wedding-collection', 'party-wear'];
      
      const lead = {
        id: 'lead-' + Date.now(),
        name: mockNames[Math.floor(Math.random() * mockNames.length)],
        phone: mockPhone,
        email: mockEmail,
        category: mockCats[Math.floor(Math.random() * mockCats.length)],
        timestamp: new Date().toISOString(),
        status: 'Interested',
        source: 'Live Testing'
      };

      state.leads.unshift(lead);
      localStorage.setItem('rk_leads', JSON.stringify(state.leads));
      updateBadges();
      renderCRMLeadsTable();
      showToast(`New Lead Captured: ${lead.name} (${lead.phone})`);
    });
  }
}

function openPopup(popupId) {
  const element = document.getElementById(popupId);
  if (element) element.classList.add('active');
}

function closePopup(popupId) {
  const element = document.getElementById(popupId);
  if (element) element.classList.remove('active');
}

// Notification trigger for Admin wow factor
function simulateCRMUpdateNotification() {
  // If owner switches to Owner Dashboard, they see the new data immediately
  const ownerBtn = document.getElementById('view-owner-btn');
  if (ownerBtn) {
    // Pulse animation or highlight on Owner Dashboard button to grab attention
    ownerBtn.style.animation = 'pulse-gold 1.5s infinite alternate';
    setTimeout(() => {
      ownerBtn.style.animation = '';
    }, 8000);
  }
}

// --- GLOBAL NOTIFICATIONS ---
function showToast(message) {
  const toast = document.getElementById('success-toast');
  const msgSpan = document.getElementById('toast-message');
  if (toast && msgSpan) {
    msgSpan.innerHTML = message;
    toast.classList.add('active');
    setTimeout(() => {
      toast.classList.remove('active');
    }, 4000);
  }
}

// --- GLOBAL BADGES & SYSTEM SYNC ---
function updateBadges() {
  document.getElementById('wishlist-count').textContent = state.wishlist.length;
  document.getElementById('cart-count').textContent = state.cart.length;
  
  const wishBadge = document.getElementById('dash-wishlist-count');
  if (wishBadge) wishBadge.textContent = state.wishlist.length;

  const crmBadge = document.getElementById('admin-crm-badge');
  if (crmBadge) crmBadge.textContent = state.leads.length;

  const kpiLeads = document.getElementById('admin-lead-kpi-count');
  if (kpiLeads) kpiLeads.textContent = state.leads.length.toLocaleString('en-IN');
}

// --- CUSTOMER WISHLIST AND CART ---
function toggleWishlist(productId, btnElement) {
  const idx = state.wishlist.indexOf(productId);
  let msg = '';
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    msg = 'Item removed from Wishlist';
    if (btnElement) {
      btnElement.classList.remove('active');
      btnElement.querySelector('i').style.fill = 'none';
    }
  } else {
    state.wishlist.push(productId);
    msg = 'Item added to Wishlist! ❤️';
    if (btnElement) {
      btnElement.classList.add('active');
      btnElement.querySelector('i').style.fill = '#E02424';
    }
  }
  localStorage.setItem('rk_wishlist', JSON.stringify(state.wishlist));
  updateBadges();
  showToast(msg);
}

function addToCart(productId, size = 'M') {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  const existing = state.cart.find(item => item.id === productId && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: productId,
      title: prod.title,
      price: prod.price,
      image: prod.images[0],
      size: size,
      qty: 1
    });
  }

  localStorage.setItem('rk_cart', JSON.stringify(state.cart));
  updateBadges();
  showToast(`Added **${prod.title}** (Size ${size}) to Cart! 🛍️`);
}

// --- PRODUCT DETAILS MODAL VIEW ---
window.openProductModal = (productId) => {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  state.selectedProductSize = 'M'; // Reset size selection
  const modal = document.getElementById('product-detail-modal');
  const modalBody = document.getElementById('product-detail-modal-body');
  
  const discountPct = Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100);

  // Load size buttons
  let sizeButtonsHtml = '';
  prod.sizes.forEach(size => {
    sizeButtonsHtml += `
      <button class="size-selector-btn ${size === 'M' ? 'active' : ''}" data-size="${size}">${size}</button>
    `;
  });

  // Load thumb images
  let thumbsHtml = '';
  prod.images.forEach((img, idx) => {
    thumbsHtml += `
      <img src="${img}" class="thumb-img ${idx === 0 ? 'active' : ''}" data-index="${idx}" alt="thumbnail"/>
    `;
  });

  modalBody.innerHTML = `
    <!-- Gallery -->
    <div class="product-detail-gallery">
      <div class="product-detail-main-img-wrap" id="detail-main-img-wrap">
        <img src="${prod.images[0]}" id="detail-main-img" class="product-detail-main-img" alt="${prod.title}"/>
      </div>
      <div class="product-detail-thumbs">
        ${thumbsHtml}
      </div>
    </div>

    <!-- Info Detail -->
    <div class="product-detail-info">
      <span class="product-detail-tag">${categories.find(c => c.id === prod.category)?.name || ''}</span>
      <h2 class="product-detail-title">${prod.title}</h2>
      
      <div class="product-detail-meta">
        <span class="product-detail-rating">
          <i data-lucide="star" style="width:14px; height:14px; fill:currentColor; display:inline;"></i>
          <strong>${prod.rating}</strong> (${prod.reviewsCount} reviews)
        </span>
        <span>|</span>
        <span>In Stock</span>
      </div>

      <div class="product-detail-price">
        <span class="current">₹${prod.price.toLocaleString('en-IN')}</span>
        <span class="original">₹${prod.originalPrice.toLocaleString('en-IN')}</span>
        <span class="price-discount" style="font-size:1rem;">${discountPct}% OFF</span>
      </div>

      <p class="product-detail-desc">${prod.description}</p>

      <div class="detail-spec-list">
        <div class="detail-spec-item">
          <strong>Fabric:</strong>
          <span>${prod.fabric}</span>
        </div>
        <div class="detail-spec-item">
          <strong>Color:</strong>
          <span>${prod.color}</span>
        </div>
        <div class="detail-spec-item">
          <strong>Care:</strong>
          <span>Dry Clean Recommended</span>
        </div>
      </div>

      <!-- Size Selector -->
      <div class="product-options-row">
        <div class="product-options-label">Select Size</div>
        <div class="size-btn-group" id="detail-size-group">
          ${sizeButtonsHtml}
        </div>
      </div>

      <!-- Actions -->
      <div class="product-detail-actions">
        <button class="btn btn-dark" id="modal-add-to-cart-btn">
          <i data-lucide="shopping-cart" style="width: 16px; height: 16px; margin-right: 8px;"></i> Add To Cart
        </button>
        <button class="btn btn-whatsapp" id="modal-whatsapp-btn">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="margin-right:8px;"><path d="M12.031 6c-3.314 0-6 2.686-6 6 0 1.254.387 2.418 1.05 3.38l-1.05 3.12 3.203-1.026C10.158 17.794 11.066 18 12.031 18c3.314 0 6-2.686 6-6s-2.686-6-6-6zm4.184 8.784c-.18.514-.88.943-1.42 1.01-.486.06-1.12.074-1.79-.137-.41-.129-.93-.33-1.545-.6-2.62-1.144-4.32-3.83-4.45-4.004-.13-.174-1.05-1.407-1.05-2.686 0-1.28.66-1.91.896-2.15.236-.24.515-.3.687-.3.17 0 .344.004.493.012.15.008.35-.05.547.42.203.486.69 1.68.75 1.8.06.12.1.26.015.426-.08.17-.126.278-.25.425-.12.147-.26.326-.37.44-.12.12-.246.25-.103.493.14.24.63.1.033.44.823 1.265 1.503 1.942 2.326 2.316.24.11.48.163.665.07.185-.09.802-.93.916-1.25.115-.32.23-.27.394-.21.164.06 1.04.49 1.22.58.18.09.3.136.344.214.045.078.045.45-.136.963z"/></svg>
          Order on WhatsApp
        </button>
      </div>
    </div>
  `;

  lucide.createIcons();

  // Attach interactive features to modal:
  // 1. Thumbnail click changer
  const thumbs = modalBody.querySelectorAll('.thumb-img');
  const mainImg = document.getElementById('detail-main-img');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      mainImg.src = prod.images[parseInt(thumb.getAttribute('data-index'))];
    });
  });

  // 2. Image Zoom Effect
  const imgWrap = document.getElementById('detail-main-img-wrap');
  imgWrap.addEventListener('mousemove', (e) => {
    const { left, top, width, height } = imgWrap.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    mainImg.style.transformOrigin = `${x}% ${y}%`;
    mainImg.style.transform = 'scale(1.5)';
  });
  imgWrap.addEventListener('mouseleave', () => {
    mainImg.style.transform = 'scale(1)';
  });

  // 3. Size button selector
  const sizeBtns = modalBody.querySelectorAll('.size-selector-btn');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedProductSize = btn.getAttribute('data-size');
    });
  });

  // 4. Cart Action
  document.getElementById('modal-add-to-cart-btn').addEventListener('click', () => {
    addToCart(prod.id, state.selectedProductSize);
  });

  // 5. WhatsApp Action
  document.getElementById('modal-whatsapp-btn').addEventListener('click', () => {
    orderOnWhatsApp(prod.id, state.selectedProductSize);
  });

  modal.classList.add('active');
};

// --- WHATSAPP ORDERING SYSTEM ---
function orderOnWhatsApp(productId, size) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  const text = `Hello RK Boutique,\n\nI am interested in ordering:\nProduct: *${prod.title}*\nSize: *${size}*\nPrice: *₹${prod.price.toLocaleString('en-IN')}*\n\nPlease confirm availability and details.\n\nThank you.`;
  const url = `https://wa.me/919867426461?text=${encodeURIComponent(text)}`;

  // Capture user info in CRM dynamically if they hit checkout (creates a direct link)
  // Check if they are already in CRM, if not, queue a temporary lead
  const exists = state.leads.find(l => l.name === 'Anonymous WhatsApp Lead' || l.source === 'WhatsApp Link Click');
  if (!exists) {
    const lead = {
      id: 'lead-wa-' + Date.now(),
      name: 'Anonymous WhatsApp Buyer',
      phone: '9867426461',
      email: 'whatsapp@rkboutique.com',
      category: prod.category,
      timestamp: new Date().toISOString(),
      status: 'Interested',
      source: 'WhatsApp Order'
    };
    state.leads.unshift(lead);
    localStorage.setItem('rk_leads', JSON.stringify(state.leads));
    updateBadges();
  }

  // Open WhatsApp
  window.open(url, '_blank');
}

// --- CUSTOMER ACCOUNT DASHBOARD RENDERING ---
function renderCustomerDashboard() {
  const container = document.getElementById('dashboard-content-container');
  if (!container) return;

  // Add click events to sidebar tabs
  document.querySelectorAll('.dashboard-sidebar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dashboard-sidebar-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeCustomerTab = btn.getAttribute('data-dashboard-tab');
      renderCustomerDashboardTab();
    });
  });

  renderCustomerDashboardTab();
}

function renderCustomerDashboardTab() {
  const container = document.getElementById('dashboard-content-container');
  if (!container) return;

  const tab = state.activeCustomerTab;

  if (tab === 'orders') {
    let ordersHtml = '';
    state.orders.forEach(order => {
      ordersHtml += `
        <tr>
          <td><strong>${order.id}</strong></td>
          <td>${order.items}</td>
          <td>₹${order.total.toLocaleString('en-IN')}</td>
          <td>${order.date}</td>
          <td><span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span></td>
        </tr>
      `;
    });

    container.innerHTML = `
      <h3>Order History</h3>
      <div class="premium-table-wrap">
        <table class="premium-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Product Details</th>
              <th>Price</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${ordersHtml || '<tr><td colspan="5" style="text-align:center;">No orders placed yet.</td></tr>'}
          </tbody>
        </table>
      </div>
    `;
  } else if (tab === 'wishlist') {
    let wishlistHtml = '';
    
    state.wishlist.forEach(prodId => {
      const prod = products.find(p => p.id === prodId);
      if (prod) {
        wishlistHtml += `
          <div class="product-card" style="margin-bottom: 0;">
            <div class="product-card-img-wrap" onclick="openProductModal('${prod.id}')">
              <img src="${prod.images[0]}" class="product-card-img" alt="${prod.title}"/>
            </div>
            <div class="product-card-info" style="padding: 15px;">
              <h4 class="product-card-title">${prod.title}</h4>
              <div class="product-card-price-wrap" style="margin-bottom: 10px;">
                <span class="price-current">₹${prod.price.toLocaleString('en-IN')}</span>
              </div>
              <button class="btn btn-dark btn-xs btn-addcart" data-product-id="${prod.id}" style="font-size:0.7rem; padding: 8px 0; width:100%; text-transform:uppercase;">
                Add To Cart
              </button>
            </div>
          </div>
        `;
      }
    });

    container.innerHTML = `
      <h3>Saved Wishlist</h3>
      ${wishlistHtml ? `
        <div class="products-grid" style="grid-template-columns: repeat(3, 1fr); gap: 20px;">
          ${wishlistHtml}
        </div>
      ` : '<p style="color:var(--text-muted); font-style:italic;">Your wishlist is empty. Browse products and tap the heart icon to save them!</p>'}
    `;

    // Reattach add to cart on wishlist tab
    container.querySelectorAll('.btn-addcart').forEach(btn => {
      btn.addEventListener('click', () => {
        addToCart(btn.getAttribute('data-product-id'), 'M');
      });
    });
  } else if (tab === 'profile') {
    container.innerHTML = `
      <h3>Profile Settings</h3>
      <form style="display:flex; flex-direction:column; gap:20px; max-width: 500px;" onsubmit="event.preventDefault(); alert('Profile settings updated!');">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" class="form-control" value="Neha Mehta" />
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" class="form-control" value="neha.mehta@gmail.com" />
        </div>
        <div class="form-group">
          <label>WhatsApp Number</label>
          <input type="tel" class="form-control" value="9867426461" />
        </div>
        <button type="submit" class="btn btn-gold" style="width: fit-content;">Save Profile Changes</button>
      </form>
    `;
  } else if (tab === 'address') {
    container.innerHTML = `
      <h3>Address Book</h3>
      <div style="background-color:var(--bg-main); border:1px solid var(--border-color); padding: 20px; max-width: 500px; display:flex; justify-content:space-between; align-items:start; margin-bottom:20px;">
        <div>
          <h5 style="margin-bottom:8px;">Default Shipping Address</h5>
          <p style="font-size:0.85rem; line-height:1.6;">Neha Mehta<br>Flat 402, Maitri Heights, Marve Road<br>Malad West, Mumbai, MH - 400064</p>
        </div>
        <button class="action-icon-btn" style="color:var(--gold-luxury)"><i data-lucide="edit-3" style="width:18px; height:18px;"></i></button>
      </div>
      <button class="btn btn-outline" style="font-size:0.75rem; padding: 10px 20px;">Add New Address</button>
    `;
  } else if (tab === 'rewards') {
    container.innerHTML = `
      <h3>Boutique Rewards Program</h3>
      <div class="rewards-showcase">
        <div class="rewards-points">
          <h4>Your Points Balance</h4>
          <p>450 Points</p>
        </div>
        <div>
          <button class="btn btn-gold" style="border-color: #FFFFFF; font-size:0.75rem; padding:10px 20px;">Redeem Points</button>
        </div>
      </div>
      <h4 style="margin-bottom:15px; font-family:var(--font-sans); font-size:0.95rem; text-transform:uppercase;">Point Earning History</h4>
      <ul style="list-style:none; display:flex; flex-direction:column; gap:12px; font-size:0.85rem;">
        <li style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-color); padding-bottom:10px;">
          <span>First Lead signup discount claimed</span>
          <strong style="color:#15803D;">+100 Points</strong>
        </li>
        <li style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-color); padding-bottom:10px;">
          <span>Ordered Mubina Georgette Sharara Set</span>
          <strong style="color:#15803D;">+350 Points</strong>
        </li>
      </ul>
    `;
  }

  lucide.createIcons();
}

// --- OWNER ADMIN DASHBOARD RENDERING ---
function renderOwnerDashboard() {
  // Clear tabs highlighting and load active page
  switchAdminTab(state.activeAdminTab);
}

function renderCharts() {
  // Delay slightly to ensure client widths are correctly computed in DOM
  setTimeout(() => {
    renderRevenueChart('revenue-trend-chart');
    renderTrafficChart('traffic-channels-chart');
  }, 100);
}

function renderCRMLeadsTable() {
  const tbody = document.getElementById('crm-leads-tbody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const searchInput = document.getElementById('crm-search-input');
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

  // Filter leads based on search query
  const filtered = state.leads.filter(lead => {
    return lead.name.toLowerCase().includes(query) || lead.phone.includes(query);
  });

  filtered.forEach(lead => {
    const tr = document.createElement('tr');
    const date = new Date(lead.timestamp).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
    });

    const categoryName = categories.find(c => c.id === lead.category)?.name || lead.category;

    tr.innerHTML = `
      <td><strong>${lead.name}</strong></td>
      <td>
        <a href="https://wa.me/91${lead.phone}?text=Hello%20${encodeURIComponent(lead.name)}%2C%20thank%20you%20for%20expressing%20interest%20in%20our%20${encodeURIComponent(categoryName)}%20at%20RK%20Boutique.%20How%20can%20we%20help%20you%3F" target="_blank" style="color:#25D366; font-weight:600; display:flex; align-items:center; gap:4px;">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12.031 6c-3.314 0-6 2.686-6 6 0 1.254.387 2.418 1.05 3.38l-1.05 3.12 3.203-1.026C10.158 17.794 11.066 18 12.031 18c3.314 0 6-2.686 6-6s-2.686-6-6-6zm4.184 8.784c-.18.514-.88.943-1.42 1.01-.486.06-1.12.074-1.79-.137-.41-.129-.93-.33-1.545-.6-2.62-1.144-4.32-3.83-4.45-4.004-.13-.174-1.05-1.407-1.05-2.686 0-1.28.66-1.91.896-2.15.236-.24.515-.3.687-.3.17 0 .344.004.493.012.15.008.35-.05.547.42.203.486.69 1.68.75 1.8.06.12.1.26.015.426-.08.17-.126.278-.25.425-.12.147-.26.326-.37.44-.12.12-.246.25-.103.493.14.24.63.1.033.44.823 1.265 1.503 1.942 2.326 2.316.24.11.48.163.665.07.185-.09.802-.93.916-1.25.115-.32.23-.27.394-.21.164.06 1.04.49 1.22.58.18.09.3.136.344.214.045.078.045.45-.136.963z"/></svg>
          ${lead.phone}
        </a>
      </td>
      <td>${lead.email}</td>
      <td><span style="font-weight:500;">${categoryName}</span></td>
      <td><span style="font-size:0.75rem; text-transform:uppercase; font-weight:600; color:var(--gold-luxury);">${lead.source}</span></td>
      <td>${date}</td>
      <td><span class="status-badge status-interested">${lead.status}</span></td>
    `;
    tbody.appendChild(tr);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 20px; color:var(--text-muted);">No leads matching search criteria.</td></tr>`;
  }

  // Setup live search listener
  if (searchInput && !searchInput.dataset.listening) {
    searchInput.dataset.listening = "true";
    searchInput.addEventListener('input', renderCRMLeadsTable);
  }
}

function renderAdminOrdersTable() {
  const tbody = document.getElementById('admin-orders-tbody');
  if (!tbody) return;
  tbody.innerHTML = '';

  state.orders.forEach(order => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${order.id}</strong></td>
      <td>${order.customerName}</td>
      <td>${order.phone}</td>
      <td>${order.items}</td>
      <td><strong>₹${order.total.toLocaleString('en-IN')}</strong></td>
      <td>${order.date}</td>
      <td><span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

function renderAdminCampaigns() {
  const container = document.getElementById('admin-campaigns-container');
  if (!container) return;
  container.innerHTML = '';

  marketingCampaigns.forEach((camp, idx) => {
    const card = document.createElement('div');
    card.className = 'campaign-card';
    card.innerHTML = `
      <div class="campaign-details">
        <div class="campaign-meta">
          <span>Channel: ${camp.channel}</span>
          <span>&bull;</span>
          <span>Target Audience: ${camp.target}</span>
        </div>
        <h4>${camp.name}</h4>
        <div class="campaign-message-box">"${camp.message}"</div>
        <div class="campaign-stats-flex">
          <div class="campaign-stat-item">
            <h5>Sent</h5>
            <p>${camp.sentCount}</p>
          </div>
          <div class="campaign-stat-item">
            <h5>Read Rate</h5>
            <p>${camp.readRate}</p>
          </div>
          <div class="campaign-stat-item">
            <h5>Clicks</h5>
            <p>${camp.clicks}</p>
          </div>
          <div class="campaign-stat-item">
            <h5>Sales Conversion</h5>
            <p style="color:#15803D;">${camp.salesGenerated}</p>
          </div>
        </div>
      </div>
      <div class="campaign-actions">
        <span style="font-size:0.65rem; color:#15803D; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; display:flex; align-items:center; gap:4px;">
          <i data-lucide="check-circle" style="width:12px; height:12px;"></i> Active Campaign
        </span>
        <button class="btn btn-gold btn-xs btn-run-campaign" data-index="${idx}" style="font-size:0.75rem; padding: 10px 20px;">
          <i data-lucide="send" style="width:12px; height:12px; margin-right:6px;"></i> Send Blast
        </button>
      </div>
    `;

    card.querySelector('.btn-run-campaign').addEventListener('click', (e) => {
      simulateSendBlast(camp);
    });

    container.appendChild(card);
  });
}

function simulateSendBlast(campaign) {
  showToast(`Initiating WhatsApp broadcast API for <strong>${campaign.name}</strong>...`);
  
  // Show a fake loader and send success
  setTimeout(() => {
    showToast(`SUCCESS: Broadcast sent to ${campaign.sentCount} customers! Direct feedback loops initiated.`);
  }, 1800);
}

// --- FAKE LIVE ACTIVITY POPUPS QUEUE ---
function initFakeLiveActivityPopups() {
  const popup = document.getElementById('live-activity-popup');
  const avatar = document.getElementById('live-activity-avatar');
  const name = document.getElementById('live-activity-name');
  const text = document.getElementById('live-activity-text');

  if (!popup || !avatar || !name || !text) return;

  const alertsQueue = [
    { delay: 5000, name: 'Priya from Mumbai', text: 'just viewed Wedding Collection', avatar: 'P' },
    { delay: 10000, name: 'Sneha from Bandra', text: 'added Designer Kurti to Wishlist', avatar: 'S' },
    { delay: 18000, name: 'Riya from Andheri', text: 'requested details on Sharara Set', avatar: 'R' }
  ];

  alertsQueue.forEach(item => {
    setTimeout(() => {
      // Only show activity toasts if customer mode is active
      if (state.viewMode === 'customer' || state.viewMode === 'customer-dashboard') {
        avatar.textContent = item.avatar;
        name.textContent = item.name;
        text.textContent = item.text;
        
        popup.classList.add('active');
        
        // Hide after 4 seconds
        setTimeout(() => {
          popup.classList.remove('active');
        }, 4000);
      }
    }, item.delay);
  });
}

// --- INTERACTIVE DEMO ONBOARDING TOUR ---
function setupDemoTour() {
  const tourWidget = document.getElementById('demo-tour-widget');
  const stepText = document.getElementById('tour-step-text');
  const stepIndicator = document.getElementById('tour-step-indicator');
  const prevBtn = document.getElementById('tour-prev-btn');
  const nextBtn = document.getElementById('tour-next-btn');
  const closeBtn = document.getElementById('tour-close-btn');

  if (!tourWidget || !stepText || !stepIndicator || !prevBtn || !nextBtn || !closeBtn) return;

  let currentStepIdx = 0;

  const TOUR_STEPS = [
    {
      text: "<strong>Step 1: Brand Experience</strong><br>You are in <strong>Customer View</strong>. Look at the stunning luxury storefront! Below the banners, see <em>Fake Live Alerts</em> showing real-time customer actions.",
      action: () => {
        switchView('customer');
        window.scrollToSection('home-section');
      }
    },
    {
      text: "<strong>Step 2: Interactive Leads Capture</strong><br>Enter your contact details in the <em>10% OFF Coupon Popup</em> (or wait for it to open). Submit the form to claim a discount.",
      action: () => {
        switchView('customer');
        openPopup('lead-capture-popup');
        window.scrollTo(0, 0);
      }
    },
    {
      text: "<strong>Step 3: Toggle Owner Dashboard</strong><br>Let's check the business side! Swapping is easy: click the floating <strong>Owner Dashboard</strong> button at the bottom center or top right.",
      action: () => {
        switchView('owner');
        switchAdminTab('analytics');
      }
    },
    {
      text: "<strong>Step 4: Live CRM Data Sync</strong><br>Click the <strong>Leads CRM</strong> tab. <em>Notice how your test signup details appeared instantly at the top of the table!</em>",
      action: () => {
        switchView('owner');
        switchAdminTab('crm');
      }
    },
    {
      text: "<strong>Step 5: WhatsApp Repeat Campaigns</strong><br>Go to the <strong>Campaigns</strong> tab. Click <em>Send Blast</em> on a festival campaign to see how easy it is to message your database.",
      action: () => {
        switchView('owner');
        switchAdminTab('campaigns');
      }
    },
    {
      text: "<strong>Step 6: Business Growth blueprint</strong><br>Finally, go to the <strong>Business Growth Potential 🔥</strong> page. This shows you the side-by-side comparison to close the sale!",
      action: () => {
        switchView('owner');
        switchAdminTab('growth-potential');
      }
    }
  ];

  function renderStep() {
    const step = TOUR_STEPS[currentStepIdx];
    stepText.innerHTML = step.text;
    stepIndicator.textContent = `Step ${currentStepIdx + 1} of ${TOUR_STEPS.length}`;
    
    // Disable/enable prev
    prevBtn.disabled = currentStepIdx === 0;
    prevBtn.style.opacity = currentStepIdx === 0 ? '0.5' : '1';
    
    // Change next text on last step
    if (currentStepIdx === TOUR_STEPS.length - 1) {
      nextBtn.textContent = 'Finish';
    } else {
      nextBtn.textContent = 'Next';
    }

    // Trigger step-associated automatic action
    step.action();
  }

  nextBtn.addEventListener('click', () => {
    if (currentStepIdx < TOUR_STEPS.length - 1) {
      currentStepIdx++;
      renderStep();
    } else {
      // Finish Tour
      tourWidget.style.display = 'none';
      showToast('Tour completed! Let\'s close this client! 💼');
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentStepIdx > 0) {
      currentStepIdx--;
      renderStep();
    }
  });

  closeBtn.addEventListener('click', () => {
    tourWidget.style.display = 'none';
  });

  // Render initial tour step
  renderStep();
}
