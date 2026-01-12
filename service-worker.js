/**
 * NCR Management System - Service Worker
 * PWA Support with Offline Capabilities
 * Version: 1.0.0
 */

const CACHE_NAME = 'ncr-system-v1.0.0';
const RUNTIME_CACHE = 'ncr-runtime-v1.0.0';

// ไฟล์ที่ต้อง Cache สำหรับ Offline
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

// Firebase URLs ที่ต้อง Cache
const FIREBASE_URLS = [
  'https://www.gstatic.com/firebasejs/',
  'https://cdn.jsdelivr.net/',
  'https://fonts.googleapis.com/',
  'https://fonts.gstatic.com/'
];

// ===============================================
// INSTALL EVENT - Cache Static Assets
// ===============================================
self.addEventListener('install', (event) => {
  console.log('🔧 Service Worker: Installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('📦 Service Worker: Caching static assets');
        return cache.addAll(STATIC_ASSETS.map(url => new Request(url, {
          cache: 'reload'
        })));
      })
      .then(() => {
        console.log('✅ Service Worker: Installation complete');
        return self.skipWaiting(); // Activate immediately
      })
      .catch((error) => {
        console.error('❌ Service Worker: Installation failed', error);
      })
  );
});

// ===============================================
// ACTIVATE EVENT - Clean Old Caches
// ===============================================
self.addEventListener('activate', (event) => {
  console.log('🚀 Service Worker: Activating...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((cacheName) => {
              // ลบ cache เก่าที่ไม่ใช้แล้ว
              return cacheName.startsWith('ncr-') && 
                     cacheName !== CACHE_NAME && 
                     cacheName !== RUNTIME_CACHE;
            })
            .map((cacheName) => {
              console.log('🗑️ Service Worker: Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            })
        );
      })
      .then(() => {
        console.log('✅ Service Worker: Activation complete');
        return self.clients.claim(); // Take control immediately
      })
  );
});

// ===============================================
// FETCH EVENT - Network First Strategy
// ===============================================
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // ข้าม Chrome extensions และ non-http(s)
  if (!request.url.startsWith('http')) {
    return;
  }
  
  // Strategy 1: Network First (สำหรับ Firebase/API)
  if (isFirebaseRequest(url) || isAPIRequest(url)) {
    event.respondWith(networkFirst(request));
    return;
  }
  
  // Strategy 2: Cache First (สำหรับ Static Assets)
  if (isStaticAsset(url)) {
    event.respondWith(cacheFirst(request));
    return;
  }
  
  // Strategy 3: Stale While Revalidate (สำหรับ HTML/CSS/JS)
  event.respondWith(staleWhileRevalidate(request));
});

// ===============================================
// CACHING STRATEGIES
// ===============================================

/**
 * Network First - พยายาม fetch จาก network ก่อน ถ้าไม่ได้ใช้ cache
 * เหมาะสำหรับ: API calls, Firebase
 */
async function networkFirst(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  
  try {
    const response = await fetch(request);
    
    // บันทึกลง cache ถ้าสำเร็จ
    if (response.ok) {
      cache.put(request, response.clone());
    }
    
    return response;
  } catch (error) {
    // ถ้า network ล้มเหลว ใช้ cache
    const cached = await cache.match(request);
    
    if (cached) {
      console.log('📦 Service Worker: Serving from cache (offline):', request.url);
      return cached;
    }
    
    // ถ้าไม่มี cache ส่ง offline page
    return new Response(
      JSON.stringify({
        error: 'Network Error',
        message: 'Unable to fetch data. Please check your internet connection.',
        offline: true
      }),
      {
        status: 503,
        statusText: 'Service Unavailable',
        headers: new Headers({
          'Content-Type': 'application/json'
        })
      }
    );
  }
}

/**
 * Cache First - ใช้ cache ก่อน ถ้าไม่มีค่อย fetch
 * เหมาะสำหรับ: Images, Fonts, Static files
 */
async function cacheFirst(request) {
  const cached = await caches.match(request);
  
  if (cached) {
    return cached;
  }
  
  try {
    const response = await fetch(request);
    const cache = await caches.open(RUNTIME_CACHE);
    
    if (response.ok) {
      cache.put(request, response.clone());
    }
    
    return response;
  } catch (error) {
    console.error('❌ Service Worker: Failed to fetch:', request.url, error);
    return new Response('Network Error', { status: 408 });
  }
}

/**
 * Stale While Revalidate - ใช้ cache ทันที แต่ fetch ใหม่เบื้องหลัง
 * เหมาะสำหรับ: HTML, CSS, JS
 */
async function staleWhileRevalidate(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
  
  const fetchPromise = fetch(request).then((response) => {
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  }).catch((error) => {
    console.error('❌ Service Worker: Failed to fetch:', request.url, error);
    return cached; // Return cached version on error
  });
  
  // ส่ง cache ก่อนถ้ามี ไม่งั้นรอ fetch
  return cached || fetchPromise;
}

// ===============================================
// HELPER FUNCTIONS
// ===============================================

function isFirebaseRequest(url) {
  return url.hostname.includes('firebaseio.com') ||
         url.hostname.includes('googleapis.com') ||
         url.hostname.includes('firebasestorage.googleapis.com');
}

function isAPIRequest(url) {
  return url.pathname.includes('/api/') ||
         url.pathname.includes('/@emailjs/');
}

function isStaticAsset(url) {
  return url.pathname.match(/\.(jpg|jpeg|png|gif|webp|svg|ico|woff|woff2|ttf|eot)$/i);
}

// ===============================================
// BACKGROUND SYNC (Optional)
// ===============================================
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-ncr-data') {
    console.log('🔄 Service Worker: Background sync triggered');
    event.waitUntil(syncNCRData());
  }
});

async function syncNCRData() {
  // TODO: Implement background sync logic
  console.log('🔄 Service Worker: Syncing NCR data...');
  // ส่งข้อมูลที่รอการ sync ไปยัง Firebase
}

// ===============================================
// PUSH NOTIFICATIONS (Optional)
// ===============================================
self.addEventListener('push', (event) => {
  console.log('📬 Service Worker: Push notification received');
  
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'NCR System';
  const options = {
    body: data.body || 'You have a new notification',
    icon: '/icons/icon-192.png',
    badge: '/icons/badge-72.png',
    vibrate: [200, 100, 200],
    data: data.data || {},
    actions: data.actions || []
  };
  
  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener('notificationclick', (event) => {
  console.log('🔔 Service Worker: Notification clicked');
  
  event.notification.close();
  
  event.waitUntil(
    clients.openWindow(event.notification.data.url || '/')
  );
});

// ===============================================
// MESSAGE EVENT - Communication with Client
// ===============================================
self.addEventListener('message', (event) => {
  console.log('💬 Service Worker: Message received:', event.data);
  
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data.type === 'CLEAR_CACHE') {
    event.waitUntil(
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName.startsWith('ncr-')) {
              return caches.delete(cacheName);
            }
          })
        );
      }).then(() => {
        event.ports[0].postMessage({ success: true });
      })
    );
  }
});

console.log('✅ Service Worker: Script loaded successfully');
