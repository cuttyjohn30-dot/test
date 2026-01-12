/**
 * NCR Management System - Mobile UI & PWA Manager
 * Handles responsive behavior and PWA features
 * Version: 1.0.0
 */

(function() {
  'use strict';

  // ============================================
  // PWA INSTALLATION
  // ============================================
  
  let deferredPrompt;
  let isInstalled = false;

  /**
   * Initialize PWA
   */
  function initPWA() {
    console.log('📱 Initializing PWA...');
    
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      isInstalled = true;
      console.log('✅ PWA: Already installed');
    }
    
    // Register Service Worker
    if ('serviceWorker' in navigator) {
      registerServiceWorker();
    }
    
    // Listen for install prompt
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    
    // Listen for app installed event
    window.addEventListener('appinstalled', handleAppInstalled);
    
    // Check for updates
    checkForUpdates();
  }

  /**
   * Register Service Worker
   */
  async function registerServiceWorker() {
    try {
      const registration = await navigator.serviceWorker.register('/service-worker.js', {
        scope: '/'
      });
      
      console.log('✅ Service Worker registered:', registration.scope);
      
      // Listen for updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        console.log('🔄 New Service Worker found, installing...');
        
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            console.log('🆕 New version available!');
            showUpdateNotification();
          }
        });
      });
      
    } catch (error) {
      console.error('❌ Service Worker registration failed:', error);
    }
  }

  /**
   * Handle before install prompt
   */
  function handleBeforeInstallPrompt(event) {
    console.log('💾 Install prompt available');
    
    // Prevent default prompt
    event.preventDefault();
    
    // Store for later use
    deferredPrompt = event;
    
    // Show custom install button
    showInstallButton();
  }

  /**
   * Handle app installed
   */
  function handleAppInstalled(event) {
    console.log('✅ PWA installed successfully');
    isInstalled = true;
    
    // Hide install button
    hideInstallButton();
    
    // Show success message
    showAlert('✅ App installed! You can now use it offline.', 'success');
    
    // Track installation
    trackEvent('pwa_installed');
  }

  /**
   * Show install button
   */
  function showInstallButton() {
    const installBtn = document.getElementById('pwa-install-btn');
    if (installBtn) {
      installBtn.style.display = 'flex';
      installBtn.onclick = promptInstall;
    }
  }

  /**
   * Hide install button
   */
  function hideInstallButton() {
    const installBtn = document.getElementById('pwa-install-btn');
    if (installBtn) {
      installBtn.style.display = 'none';
    }
  }

  /**
   * Prompt user to install
   */
  async function promptInstall() {
    if (!deferredPrompt) {
      console.log('⚠️ Install prompt not available');
      return;
    }
    
    // Show the prompt
    deferredPrompt.prompt();
    
    // Wait for user response
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`👤 User ${outcome} the install prompt`);
    
    // Clear the prompt
    deferredPrompt = null;
    
    // Hide button
    hideInstallButton();
  }

  /**
   * Check for updates
   */
  async function checkForUpdates() {
    if (!navigator.serviceWorker || !navigator.serviceWorker.controller) {
      return;
    }
    
    try {
      const registration = await navigator.serviceWorker.getRegistration();
      if (registration) {
        registration.update();
      }
    } catch (error) {
      console.error('❌ Error checking for updates:', error);
    }
  }

  /**
   * Show update notification
   */
  function showUpdateNotification() {
    const message = 'A new version is available! Refresh to update.';
    const confirmed = confirm(message);
    
    if (confirmed) {
      // Send skip waiting message
      if (navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
      }
      // Reload page
      window.location.reload();
    }
  }

  // ============================================
  // MOBILE UI MANAGEMENT
  // ============================================

  /**
   * Initialize Mobile UI
   */
  function initMobileUI() {
    console.log('📱 Initializing Mobile UI...');
    
    // Detect device type
    detectDevice();
    
    // Setup hamburger menu
    setupHamburgerMenu();
    
    // Setup bottom navigation
    setupBottomNav();
    
    // Setup touch events
    setupTouchEvents();
    
    // Setup viewport height fix for mobile browsers
    setupViewportHeightFix();
    
    // Setup orientation change handler
    setupOrientationHandler();
    
    console.log('✅ Mobile UI initialized');
  }

  /**
   * Detect device type
   */
  function detectDevice() {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const isTablet = /iPad|Android/i.test(navigator.userAgent) && window.innerWidth >= 768;
    const isDesktop = !isMobile && !isTablet;
    
    document.body.classList.add(
      isMobile ? 'is-mobile' : 
      isTablet ? 'is-tablet' : 
      'is-desktop'
    );
    
    // Add to window for global access
    window.deviceInfo = { isMobile, isTablet, isDesktop };
    
    console.log('📱 Device:', { isMobile, isTablet, isDesktop });
  }

  /**
   * Setup hamburger menu
   */
  function setupHamburgerMenu() {
    const hamburger = document.getElementById('hamburger-btn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (!hamburger || !sidebar) return;
    
    // Toggle sidebar
    hamburger.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      
      if (overlay) {
        overlay.classList.toggle('active', isOpen);
      }
      
      // Prevent body scroll when menu open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    
    // Close on overlay click
    if (overlay) {
      overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        hamburger.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
    
    // Close on link click (mobile)
    const sidebarLinks = sidebar.querySelectorAll('a, button');
    sidebarLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
          sidebar.classList.remove('open');
          hamburger.classList.remove('active');
          if (overlay) overlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });
  }

  /**
   * Setup bottom navigation
   */
  function setupBottomNav() {
    const bottomNav = document.getElementById('bottom-nav');
    if (!bottomNav) return;
    
    const navItems = bottomNav.querySelectorAll('.bottom-nav-item');
    
    navItems.forEach(item => {
      item.addEventListener('click', function() {
        // Remove active from all
        navItems.forEach(i => i.classList.remove('active'));
        // Add active to clicked
        this.classList.add('active');
      });
    });
  }

  /**
   * Setup touch events
   */
  function setupTouchEvents() {
    // Prevent double-tap zoom on buttons
    const buttons = document.querySelectorAll('button, .btn, a');
    buttons.forEach(button => {
      button.addEventListener('touchend', function(e) {
        e.preventDefault();
        this.click();
      }, { passive: false });
    });
    
    // Add touch-active class for visual feedback
    document.addEventListener('touchstart', (e) => {
      const target = e.target.closest('button, .btn, a');
      if (target) {
        target.classList.add('touch-active');
      }
    }, { passive: true });
    
    document.addEventListener('touchend', (e) => {
      const target = e.target.closest('button, .btn, a');
      if (target) {
        setTimeout(() => {
          target.classList.remove('touch-active');
        }, 300);
      }
    }, { passive: true });
  }

  /**
   * Setup viewport height fix
   * Fixes issue with mobile browser address bars
   */
  function setupViewportHeightFix() {
    function updateVH() {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    updateVH();
    window.addEventListener('resize', updateVH);
    window.addEventListener('orientationchange', () => {
      setTimeout(updateVH, 100);
    });
  }

  /**
   * Setup orientation handler
   */
  function setupOrientationHandler() {
    if (!window.screen || !window.screen.orientation) return;
    
    function handleOrientationChange() {
      const orientation = window.screen.orientation.type;
      console.log('📱 Orientation changed:', orientation);
      
      document.body.classList.remove('portrait', 'landscape');
      document.body.classList.add(
        orientation.includes('portrait') ? 'portrait' : 'landscape'
      );
      
      // Trigger resize event for other components
      window.dispatchEvent(new Event('resize'));
    }
    
    window.screen.orientation.addEventListener('change', handleOrientationChange);
    handleOrientationChange(); // Initial call
  }

  // ============================================
  // TABLE TO CARD VIEW CONVERSION
  // ============================================

  /**
   * Convert table to card view for mobile
   */
  function convertTableToCards(tableId, cardContainerId) {
    const table = document.getElementById(tableId);
    const cardContainer = document.getElementById(cardContainerId);
    
    if (!table || !cardContainer) return;
    
    const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent.trim());
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    
    cardContainer.innerHTML = ''; // Clear existing cards
    
    rows.forEach(row => {
      const cells = Array.from(row.querySelectorAll('td'));
      const card = createCard(headers, cells, row);
      cardContainer.appendChild(card);
    });
  }

  /**
   * Create card from table row
   */
  function createCard(headers, cells, originalRow) {
    const card = document.createElement('div');
    card.className = 'ncr-card animate-slide-up';
    card.dataset.rowId = originalRow.dataset.id || '';
    
    // Card header (first 2 cells typically)
    const cardHeader = document.createElement('div');
    cardHeader.className = 'ncr-card-header';
    cardHeader.innerHTML = `
      <div class="ncr-card-number">${cells[0]?.textContent || ''}</div>
      <div class="ncr-card-status">${cells[1]?.textContent || ''}</div>
    `;
    card.appendChild(cardHeader);
    
    // Card body (remaining cells)
    const cardBody = document.createElement('div');
    cardBody.className = 'ncr-card-body';
    
    for (let i = 2; i < cells.length - 1; i++) { // Skip last cell (actions)
      const field = document.createElement('div');
      field.className = 'ncr-card-field';
      field.innerHTML = `
        <span class="ncr-card-label">${headers[i]}:</span>
        <span class="ncr-card-value">${cells[i]?.textContent || '-'}</span>
      `;
      cardBody.appendChild(field);
    }
    
    card.appendChild(cardBody);
    
    // Card actions (last cell)
    const actionsCell = cells[cells.length - 1];
    if (actionsCell) {
      const cardActions = document.createElement('div');
      cardActions.className = 'ncr-card-actions';
      cardActions.innerHTML = actionsCell.innerHTML;
      card.appendChild(cardActions);
    }
    
    return card;
  }

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================

  /**
   * Track event (placeholder for analytics)
   */
  function trackEvent(eventName, eventData = {}) {
    console.log('📊 Event:', eventName, eventData);
    // TODO: Implement analytics tracking
  }

  /**
   * Show alert (use existing function if available)
   */
  function showAlert(message, type = 'info') {
    if (window.showAlert && typeof window.showAlert === 'function') {
      window.showAlert(message, type);
    } else {
      console.log(`[${type.toUpperCase()}]`, message);
      alert(message);
    }
  }

  /**
   * Detect if online/offline
   */
  function setupOnlineOfflineDetection() {
    function updateOnlineStatus() {
      const isOnline = navigator.onLine;
      document.body.classList.toggle('is-offline', !isOnline);
      
      if (!isOnline) {
        showAlert('⚠️ You are offline. Some features may be limited.', 'warning');
      } else {
        showAlert('✅ Back online!', 'success');
      }
      
      console.log('🌐 Network status:', isOnline ? 'Online' : 'Offline');
    }
    
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    
    // Initial check
    updateOnlineStatus();
  }

  /**
   * Add pull-to-refresh (optional)
   */
  function setupPullToRefresh() {
    let startY = 0;
    let currentY = 0;
    let isPulling = false;
    
    document.addEventListener('touchstart', (e) => {
      if (window.scrollY === 0) {
        startY = e.touches[0].pageY;
        isPulling = true;
      }
    }, { passive: true });
    
    document.addEventListener('touchmove', (e) => {
      if (isPulling) {
        currentY = e.touches[0].pageY;
        const pullDistance = currentY - startY;
        
        if (pullDistance > 100) {
          // Show refresh indicator
          console.log('🔄 Pull to refresh triggered');
        }
      }
    }, { passive: true });
    
    document.addEventListener('touchend', () => {
      if (isPulling && (currentY - startY) > 100) {
        // Trigger refresh
        window.location.reload();
      }
      isPulling = false;
      startY = 0;
      currentY = 0;
    }, { passive: true });
  }

  // ============================================
  // EXPORT TO WINDOW
  // ============================================

  window.MobileUI = {
    convertTableToCards,
    promptInstall,
    checkForUpdates,
    isInstalled: () => isInstalled,
    deviceInfo: () => window.deviceInfo
  };

  // ============================================
  // AUTO INITIALIZE
  // ============================================

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initPWA();
      initMobileUI();
      setupOnlineOfflineDetection();
      // setupPullToRefresh(); // Optional
    });
  } else {
    initPWA();
    initMobileUI();
    setupOnlineOfflineDetection();
    // setupPullToRefresh(); // Optional
  }

  console.log('✅ Mobile & PWA Manager loaded');

})();
