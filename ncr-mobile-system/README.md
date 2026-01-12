# 📱 NCR Management System - Mobile & PWA Version

ISO 9001:2015 Non-Conformance Report Management System  
By Press Systems Co., Ltd.

## 🎯 Features

### ✅ Core Features
- ✅ Complete NCR management (Create, Edit, Delete, View)
- ✅ Role-based access control (Admin, QMR, Dept Head, User, Guest)
- ✅ Firebase integration (Firestore + Storage)
- ✅ Email notifications (EmailJS)
- ✅ Image compression and upload
- ✅ Dashboard and reports
- ✅ Export to Excel/PDF

### 📱 New Mobile Features
- ✅ **Responsive Design** - Works on all devices
- ✅ **Progressive Web App (PWA)** - Install like native app
- ✅ **Offline Support** - Works without internet
- ✅ **Mobile-First UI** - Optimized for touch
- ✅ **Bottom Navigation** - Easy thumb access
- ✅ **Card View** - Tables convert to cards on mobile
- ✅ **Touch-Friendly** - 44px minimum touch targets
- ✅ **Full-Screen Modals** - Better mobile experience
- ✅ **Hamburger Menu** - Space-efficient navigation

---

## 🚀 Quick Start

### Option 1: Deploy to Firebase Hosting (แนะนำ)

```bash
# 1. ติดตั้ง Firebase CLI
npm install -g firebase-tools

# 2. Login Firebase
firebase login

# 3. Initialize project
firebase init hosting

# เลือก:
# - Use existing project: [เลือก Project ของคุณ]
# - Public directory: . (current directory)
# - Single-page app: Yes
# - GitHub auto deploy: No

# 4. Deploy!
firebase deploy --only hosting

# ✅ URL: https://your-project.web.app
```

### Option 2: Deploy to Netlify

```bash
# 1. ติดตั้ง Netlify CLI
npm install -g netlify-cli

# 2. Deploy
netlify deploy

# Follow the prompts...
# ✅ URL: https://your-app.netlify.app
```

### Option 3: Deploy to GitHub Pages

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ncr-system.git
git push -u origin main

# 2. Enable GitHub Pages in repository settings
# Settings → Pages → Source: main branch

# ✅ URL: https://YOUR_USERNAME.github.io/ncr-system
```

---

## 📂 File Structure

```
ncr-mobile-system/
├── index.html              # Main application file
├── manifest.json           # PWA manifest
├── service-worker.js       # PWA service worker
├── mobile-responsive.css   # Responsive CSS (reference)
├── mobile-pwa.js          # Mobile/PWA JS (reference)
├── icons/                  # App icons (สร้างเอง)
│   ├── icon-72.png
│   ├── icon-96.png
│   ├── icon-128.png
│   ├── icon-144.png
│   ├── icon-152.png
│   ├── icon-192.png
│   ├── icon-384.png
│   └── icon-512.png
└── README.md              # This file
```

---

## 🎨 Creating App Icons

คุณต้องสร้าง App Icons สำหรับ PWA โดยใช้โลโก้บริษัท:

### วิธีสร้าง Icons:

1. **เตรียมโลโก้** - ขนาด 1024x1024px (PNG, square)

2. **ใช้ Online Tool:**
   - https://realfavicongenerator.net/
   - https://www.pwabuilder.com/imageGenerator
   - หรือ Photoshop/Illustrator

3. **Export ตามขนาดที่ต้องการ:**
   ```
   icon-72.png   → 72x72px
   icon-96.png   → 96x96px
   icon-128.png  → 128x128px
   icon-144.png  → 144x144px
   icon-152.png  → 152x152px
   icon-192.png  → 192x192px
   icon-384.png  → 384x384px
   icon-512.png  → 512x512px
   ```

4. **วางไฟล์ในโฟลเดอร์ `/icons/`**

### ตัวอย่าง Command สำหรับ ImageMagick:
```bash
# ถ้ามี ImageMagick ติดตั้ง
convert logo.png -resize 72x72 icon-72.png
convert logo.png -resize 96x96 icon-96.png
convert logo.png -resize 128x128 icon-128.png
convert logo.png -resize 144x144 icon-144.png
convert logo.png -resize 152x152 icon-152.png
convert logo.png -resize 192x192 icon-192.png
convert logo.png -resize 384x384 icon-384.png
convert logo.png -resize 512x512 icon-512.png
```

---

## 🔧 Firebase Configuration

### 1. สร้าง Firebase Project

1. ไปที่ https://console.firebase.google.com
2. Create new project
3. Enable Firestore Database
4. Enable Firebase Storage
5. Enable Firebase Hosting

### 2. Update Firebase Config

แก้ไข Firebase config ในไฟล์ `index.html` (บรรทัดประมาณ 600-700):

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### 3. Setup Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /ncr/{document} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 4. Setup Storage Security Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /ncr-photos/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null 
                   && request.resource.size < 5 * 1024 * 1024;
    }
  }
}
```

---

## 📧 EmailJS Configuration

### 1. สร้าง EmailJS Account

1. ไปที่ https://www.emailjs.com
2. Create account (Free plan: 200 emails/month)
3. Add Email Service (Gmail/Outlook)
4. Create Email Template

### 2. Update EmailJS Config

แก้ไขในไฟล์ `index.html`:

```javascript
const EMAIL_CONFIG = {
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    publicKey: 'YOUR_PUBLIC_KEY'
};
```

---

## 📱 How to Use on Mobile

### iPhone/iPad:
1. เปิด Safari → ไปที่ URL
2. กดปุ่ม Share (📤)
3. เลือก "Add to Home Screen"
4. ตั้งชื่อ → กด "Add"
5. ✅ Icon จะปรากฏบน Home Screen

### Android:
1. เปิด Chrome → ไปที่ URL
2. กดปุ่ม Menu (⋮)
3. เลือก "Add to Home Screen" หรือ "Install app"
4. ตั้งชื่อ → กด "Add"
5. ✅ Icon จะปรากฏบน Home Screen

### Desktop:
1. เปิด Chrome/Edge
2. ไปที่ URL
3. Address bar จะมีปุ่ม Install (+)
4. กดเพื่อติดตั้ง
5. ✅ เปิดเป็น App แยกต่างหาก

---

## 🧪 Testing

### Test บน Desktop:
```bash
# Start local server
python -m http.server 8000
# หรือ
npx http-server -p 8000

# เปิด browser
# → http://localhost:8000
```

### Test บน Mobile:
1. Deploy to hosting first
2. หรือใช้ ngrok สำหรับ local testing:
```bash
npx ngrok http 8000
# → จะได้ HTTPS URL สำหรับทดสอบ
```

### Test PWA Features:
1. เปิด Chrome DevTools
2. Application tab
3. Service Workers → ตรวจสอบ registration
4. Manifest → ตรวจสอบ manifest.json
5. Storage → ตรวจสอบ cache

### Test Offline Mode:
1. เปิด Chrome DevTools
2. Network tab → เลือก "Offline"
3. Refresh page
4. ✅ ควรยังใช้งานได้ (แสดง cached content)

---

## 🐛 Troubleshooting

### Service Worker ไม่ Register:
- ✅ ต้องใช้ HTTPS (ไม่ใช่ HTTP)
- ✅ ตรวจสอบ Console errors
- ✅ ลบ old service workers: Chrome → Application → Service Workers → Unregister

### Icons ไม่แสดง:
- ✅ ตรวจสอบ path ใน manifest.json
- ✅ ไฟล์ต้องมีจริงใน `/icons/`
- ✅ Clear cache แล้วลองใหม่

### ไม่มีปุ่ม Install:
- ✅ ต้องใช้ HTTPS
- ✅ manifest.json ต้อง valid
- ✅ Service worker ต้อง registered
- ✅ Icons ต้องครบ (192px, 512px)

### Firebase Connection Error:
- ✅ ตรวจสอบ Firebase config
- ✅ ตรวจสอบ Security Rules
- ✅ ตรวจสอบ internet connection

### Mobile UI ไม่แสดง:
- ✅ Clear cache
- ✅ Hard refresh (Ctrl+Shift+R)
- ✅ ตรวจสอบ Console errors

---

## 📊 Performance Tips

### 1. Optimize Images:
- ระบบมี Image Compression อัตโนมัติ (target 80KB)
- แนะนำให้ใช้รูปขนาดไม่เกิน 2MB

### 2. Cache Strategy:
- Static assets → Cache First
- API calls → Network First
- HTML/CSS/JS → Stale While Revalidate

### 3. Loading Time:
- First Load: ~2-3 seconds
- Cached Load: ~0.5 seconds
- Offline Load: ~0.3 seconds

---

## 🔐 Security Checklist

- ✅ HTTPS only
- ✅ Firebase Security Rules configured
- ✅ User authentication required
- ✅ Role-based permissions
- ✅ File upload size limits (5MB)
- ✅ Input validation
- ✅ XSS protection

---

## 📈 Browser Support

| Browser | Desktop | Mobile | PWA |
|---------|---------|--------|-----|
| Chrome  | ✅ Yes  | ✅ Yes | ✅ Yes |
| Edge    | ✅ Yes  | ✅ Yes | ✅ Yes |
| Firefox | ✅ Yes  | ✅ Yes | ⚠️ Limited |
| Safari  | ✅ Yes  | ✅ Yes | ⚠️ Limited |
| Opera   | ✅ Yes  | ✅ Yes | ✅ Yes |

**Note:** Safari รองรับ PWA บางส่วน (ไม่มี Push Notifications)

---

## 🆘 Support

**สำหรับคำถามหรือปัญหา:**
- 📧 Email: support@presssystems.co.th
- 📱 Line: @presssystems
- 🌐 Website: https://presssystems.co.th

---

## 📝 Changelog

### Version 1.0.0 (2025-01-08)
- ✅ Initial mobile-responsive version
- ✅ PWA support with offline capabilities
- ✅ Bottom navigation for mobile
- ✅ Card view for tables on mobile
- ✅ Touch-friendly UI components
- ✅ Hamburger menu with overlay
- ✅ Full-screen modals on mobile
- ✅ Service Worker caching
- ✅ Install prompt

---

## 📜 License

© 2025 Press Systems Co., Ltd. All rights reserved.

---

## 🙏 Credits

- **Firebase** - Backend & Hosting
- **EmailJS** - Email notifications
- **Chart.js** - Charts and graphs
- **Font Awesome** - Icons (if used)

---

**🎉 Happy deploying! ขอให้ใช้งานมีประสิทธิภาพ!**
