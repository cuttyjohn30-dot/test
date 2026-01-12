# 📱 คู่มือการติดตั้งและใช้งาน NCR Management System (Mobile Version)

## 📋 สารบัญ
1. [เตรียมความพร้อม](#1-เตรียมความพร้อม)
2. [สร้าง App Icons](#2-สร้าง-app-icons)
3. [ติดตั้งและ Deploy](#3-ติดตั้งและ-deploy)
4. [ตั้งค่า Firebase](#4-ตั้งค่า-firebase)
5. [ตั้งค่า EmailJS](#5-ตั้งค่า-emailjs)
6. [ทดสอบระบบ](#6-ทดสอบระบบ)
7. [วิธีใช้งานบนมือถือ](#7-วิธีใช้งานบนมือถือ)
8. [แก้ไขปัญหา](#8-แก้ไขปัญหา)

---

## 1. เตรียมความพร้อม

### สิ่งที่ต้องมี:
- ✅ โลโก้บริษัท (ขนาดแนะนำ 1024x1024px, ไฟล์ PNG)
- ✅ Firebase Account (ฟรี)
- ✅ EmailJS Account (ฟรี, 200 emails/เดือน)
- ✅ Node.js ติดตั้งแล้ว (สำหรับ Firebase CLI)

### ติดตั้ง Firebase CLI:
```bash
npm install -g firebase-tools
```

---

## 2. สร้าง App Icons

### วิธีที่ 1: ใช้ Script อัตโนมัติ (แนะนำ)

```bash
# 1. ติดตั้ง ImageMagick (ถ้ายังไม่มี)
# macOS:
brew install imagemagick

# Ubuntu/Debian:
sudo apt-get install imagemagick

# 2. วางไฟล์ logo.png ในโฟลเดอร์โปรเจค
# 3. รัน script:
bash generate-icons.sh
```

### วิธีที่ 2: ใช้ Online Tool

1. ไปที่ https://realfavicongenerator.net/
2. อัพโหลดโลโก้
3. ดาวน์โหลด icons ที่สร้างแล้ว
4. วางในโฟลเดอร์ `icons/`

### รายการ Icons ที่ต้องมี:
```
icons/
├── icon-72.png    (72x72px)
├── icon-96.png    (96x96px)
├── icon-128.png   (128x128px)
├── icon-144.png   (144x144px)
├── icon-152.png   (152x152px)
├── icon-192.png   (192x192px)   ← สำคัญ
├── icon-384.png   (384x384px)
└── icon-512.png   (512x512px)   ← สำคัญ
```

---

## 3. ติดตั้งและ Deploy

### A. Deploy ไปที่ Firebase Hosting (แนะนำ)

```bash
# 1. Login Firebase
firebase login

# 2. ไปที่โฟลเดอร์โปรเจค
cd ncr-mobile-system

# 3. Initialize Firebase
firebase init hosting

# ตอบคำถาม:
# ? Select a default Firebase project: [เลือก project ของคุณ]
# ? What do you want to use as your public directory? . (กด Enter)
# ? Configure as a single-page app? Yes
# ? Set up automatic builds with GitHub? No
# ? File ./index.html already exists. Overwrite? No

# 4. Deploy!
firebase deploy --only hosting

# ✅ คุณจะได้ URL เช่น: https://your-project.web.app
```

### B. Deploy ไปที่ Netlify

```bash
# 1. ติดตั้ง Netlify CLI
npm install -g netlify-cli

# 2. Login
netlify login

# 3. Deploy
netlify deploy --prod

# เลือกโฟลเดอร์: .  (current directory)
# ✅ คุณจะได้ URL เช่น: https://your-app.netlify.app
```

### C. Deploy ไปที่ GitHub Pages

```bash
# 1. สร้าง GitHub Repository
git init
git add .
git commit -m "Initial deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ncr-system.git
git push -u origin main

# 2. เปิด Settings ใน GitHub
# → Pages
# → Source: main branch
# → Save

# ✅ URL: https://YOUR_USERNAME.github.io/ncr-system
```

---

## 4. ตั้งค่า Firebase

### A. สร้าง Firebase Project

1. ไปที่ https://console.firebase.google.com
2. คลิก "Add project"
3. ตั้งชื่อ project (เช่น "ncr-system")
4. เปิดใช้ Google Analytics (optional)
5. คลิก "Create project"

### B. เปิดใช้งาน Firestore Database

1. ใน Firebase Console → เลือก "Firestore Database"
2. คลิก "Create database"
3. เลือก Location: asia-southeast1 (Singapore)
4. Start in **Production mode**
5. คลิก "Enable"

### C. ตั้งค่า Security Rules

ไปที่ Firestore → Rules → แก้ไขเป็น:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // NCR Collection
    match /ncr/{document} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
      allow delete: if request.auth != null;
    }
    
    // Users Collection (optional)
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### D. เปิดใช้งาน Firebase Storage

1. ใน Firebase Console → เลือก "Storage"
2. คลิก "Get started"
3. เลือก Location: asia-southeast1
4. คลิก "Done"

### E. ตั้งค่า Storage Rules

ไปที่ Storage → Rules → แก้ไขเป็น:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /ncr-photos/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null 
                   && request.resource.size < 5 * 1024 * 1024  // Max 5MB
                   && request.resource.contentType.matches('image/.*');
    }
  }
}
```

### F. คัดลอก Firebase Config

1. ไปที่ Project Settings (⚙️) → General
2. เลื่อนลงไปที่ "Your apps"
3. คลิก Web icon (</>)
4. Register app → ตั้งชื่อ → คลิก "Register"
5. คัดลอก Config ที่ได้

### G. แก้ไขไฟล์ index.html

เปิดไฟล์ `index.html` หาบรรทัดที่มี `firebaseConfig` (ประมาณบรรทัด 600-700) แล้วแก้ไขเป็น:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSy...",              // ← แก้ไขตรงนี้
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc..."
};
```

---

## 5. ตั้งค่า EmailJS

### A. สร้าง EmailJS Account

1. ไปที่ https://www.emailjs.com
2. คลิก "Sign Up" → ใช้ Gmail/Google Account
3. Free Plan: 200 emails/เดือน (เพียงพอสำหรับการใช้งานทั่วไป)

### B. เพิ่ม Email Service

1. ไปที่ "Email Services"
2. คลิก "Add New Service"
3. เลือก Gmail (หรือ Outlook/Yahoo)
4. คลิก "Connect Account"
5. ให้สิทธิ์ EmailJS เข้าถึง Gmail
6. **จด Service ID** (เช่น "service_xyz123")

### C. สร้าง Email Template

1. ไปที่ "Email Templates"
2. คลิก "Create New Template"
3. ตั้งชื่อ: "NCR Notification"
4. แก้ไข Template:

```
Subject: 
[NCR-{{ncr_number}}] {{notification_type}}

Content:
เรียน {{to_name}},

{{message}}

รายละเอียด NCR:
- เลขที่: {{ncr_number}}
- สถานะ: {{status}}
- วันที่: {{date}}
- ผู้รายงาน: {{reporter}}

กรุณาเข้าไปตรวจสอบในระบบ:
{{system_url}}

ขอบคุณครับ/ค่ะ
NCR Management System
Press Systems Co., Ltd.
```

5. Save → **จด Template ID** (เช่น "template_abc456")

### D. Get Public Key

1. ไปที่ "Account" → "General"
2. คัดลอก **Public Key**

### E. แก้ไขไฟล์ index.html

หาบรรทัดที่มี `EMAIL_CONFIG` แล้วแก้ไขเป็น:

```javascript
const EMAIL_CONFIG = {
    serviceId: 'service_xyz123',      // ← ใส่ Service ID
    templateId: 'template_abc456',    // ← ใส่ Template ID
    publicKey: 'your_public_key'      // ← ใส่ Public Key
};
```

### F. Initialize EmailJS

หาบรรทัดที่มี `emailjs.init()` แล้วแก้ไขเป็น:

```javascript
emailjs.init('your_public_key');  // ← ใส่ Public Key เดียวกับข้างบน
```

---

## 6. ทดสอบระบบ

### A. ทดสอบบน Desktop

```bash
# 1. Start local server
python -m http.server 8000

# หรือใช้
npx http-server -p 8000

# 2. เปิด browser
http://localhost:8000
```

### B. ทดสอบบน Mobile (Local)

ใช้ ngrok สำหรับสร้าง HTTPS URL:

```bash
# 1. ติดตั้ง ngrok
npm install -g ngrok

# 2. Start local server (terminal 1)
python -m http.server 8000

# 3. Start ngrok (terminal 2)
ngrok http 8000

# 4. คัดลอก HTTPS URL ที่ได้
# เช่น https://abc123.ngrok.io

# 5. เปิด URL นี้ในมือถือ
```

### C. ทดสอบหลัง Deploy

1. เปิด URL ที่ได้จาก Firebase/Netlify/GitHub Pages
2. ทดสอบ Login (username: admin, password: admin123)
3. ทดสอบสร้าง NCR
4. ทดสอบอัพโหลดรูป
5. ทดสอบส่ง Email

### D. ทดสอบ PWA Features

1. เปิด Chrome DevTools (F12)
2. ไปที่ "Application" tab
3. ตรวจสอบ:
   - ✅ Service Workers → ต้อง registered
   - ✅ Manifest → ต้องโหลดสำเร็จ
   - ✅ Storage → ตรวจสอบ cache

### E. ทดสอบ Offline Mode

1. เปิดเว็บ → รอโหลดเสร็จ
2. เปิด DevTools → Network tab
3. เปลี่ยนเป็น "Offline"
4. Refresh หน้า
5. ✅ ควรยังใช้งานได้ (แสดง cached content)

---

## 7. วิธีใช้งานบนมือถือ

### 📱 iPhone/iPad (Safari):

1. เปิด Safari
2. พิมพ์ URL ของระบบ
3. กดปุ่ม **Share** (📤) ที่ด้านล่าง
4. เลื่อนหา **"Add to Home Screen"**
5. แก้ชื่อถ้าต้องการ
6. กด **"Add"**
7. ✅ Icon จะปรากฏบน Home Screen
8. เปิดใช้งานเหมือน App ทั่วไป

### 🤖 Android (Chrome):

1. เปิด Chrome
2. พิมพ์ URL ของระบบ
3. กดปุ่ม **Menu** (⋮) ที่มุมขวาบน
4. เลือก **"Add to Home screen"** หรือ **"Install app"**
5. แก้ชื่อถ้าต้องการ
6. กด **"Add"** หรือ **"Install"**
7. ✅ Icon จะปรากฏบน Home Screen
8. เปิดใช้งานเหมือน App ทั่วไป

### 💻 Desktop (Chrome/Edge):

1. เปิด Chrome หรือ Edge
2. ไปที่ URL ของระบบ
3. Address bar จะมีปุ่ม **Install** (+) หรือ icon คอมพิวเตอร์
4. คลิก **"Install"**
5. ✅ จะเปิดเป็น App แยกต่างหาก

---

## 8. แก้ไขปัญหา

### ❌ Service Worker ไม่ทำงาน

**สาเหตุ:** ไม่ใช่ HTTPS

**วิธีแก้:**
- ✅ Deploy ไปที่ Firebase/Netlify/GitHub Pages (มี HTTPS อัตโนมัติ)
- ✅ หรือใช้ ngrok สำหรับ local testing

---

### ❌ Icons ไม่แสดง

**สาเหตุ:** ไฟล์ icon ไม่มี หรือ path ผิด

**วิธีแก้:**
```bash
# 1. ตรวจสอบว่ามีไฟล์จริง
ls -la icons/

# 2. ต้องมีอย่างน้อย:
# - icon-192.png
# - icon-512.png

# 3. ตรวจสอบ path ใน manifest.json
# ต้องเป็น "/icons/icon-192.png" ไม่ใช่ "icons/icon-192.png"

# 4. Clear cache แล้วลองใหม่
```

---

### ❌ ไม่มีปุ่ม Install App

**สาเหตุ:** ไม่ผ่านเงื่อนไข PWA

**ตรวจสอบ:**
- ✅ ต้องใช้ HTTPS
- ✅ manifest.json ต้อง valid
- ✅ Service Worker ต้อง registered สำเร็จ
- ✅ ต้องมี icon-192.png และ icon-512.png
- ✅ start_url ใน manifest ต้องถูกต้อง

**วิธีแก้:**
```bash
# ใช้ Lighthouse ตรวจสอบ
# Chrome DevTools → Lighthouse → PWA
```

---

### ❌ Firebase Connection Error

**สาเหตุ:** Config ผิด หรือ Security Rules เข้มเกินไป

**วิธีแก้:**
```javascript
// 1. ตรวจสอบ Firebase Config
console.log(firebaseConfig);

// 2. ตรวจสอบว่า Firebase initialized
console.log(firebase.apps);

// 3. ตรวจสอบ Security Rules
// Firestore → Rules → ต้องมี allow read, write

// 4. เช็ค Console Errors
// F12 → Console → ดู error messages
```

---

### ❌ Email ไม่ส่ง

**สาเหตุ:** EmailJS config ผิด หรือ quota หมด

**วิธีแก้:**
```javascript
// 1. ตรวจสอบ EmailJS config
console.log(EMAIL_CONFIG);

// 2. ตรวจสอบ quota ที่ emailjs.com
// Dashboard → Usage

// 3. Test ด้วย console
emailjs.send(
    EMAIL_CONFIG.serviceId,
    EMAIL_CONFIG.templateId,
    { to_email: 'test@test.com', message: 'Test' },
    EMAIL_CONFIG.publicKey
).then(response => {
    console.log('✅ Email sent:', response);
}).catch(error => {
    console.error('❌ Email error:', error);
});
```

---

### ❌ Mobile UI ไม่แสดง

**สาเหตุ:** Cache เก่า

**วิธีแก้:**
```bash
# 1. Hard Refresh
# Chrome: Ctrl+Shift+R (Windows) หรือ Cmd+Shift+R (Mac)

# 2. Clear Cache
# Chrome → Settings → Privacy → Clear browsing data

# 3. Clear Service Worker
# DevTools → Application → Service Workers → Unregister

# 4. Refresh อีกครั้ง
```

---

### ❌ รูปภาพไม่แสดง

**สาเหตุ:** Firebase Storage Rules เข้มเกินไป

**วิธีแก้:**
```javascript
// Firebase Storage → Rules → แก้ไขเป็น
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /ncr-photos/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

---

## 📞 ติดต่อสอบถาม

หากมีปัญหาหรือข้อสงสัย:

- 📧 Email: support@presssystems.co.th
- 📱 Line: @presssystems  
- 🌐 Website: https://presssystems.co.th

---

## ✅ Checklist ก่อน Deploy

```
□ สร้าง Icons ครบทุกขนาด
□ ตั้งค่า Firebase Config
□ ตั้งค่า Firestore Security Rules
□ ตั้งค่า Storage Security Rules
□ ตั้งค่า EmailJS
□ ทดสอบบน Desktop
□ ทดสอบบน Mobile
□ ทดสอบ Offline mode
□ ทดสอบส่ง Email
□ ทดสอบอัพโหลดรูป
```

---

**🎉 ขอให้ Deploy สำเร็จ และใช้งานอย่างมีประสิทธิภาพ!**

© 2025 Press Systems Co., Ltd.
