# App Icons

วางไฟล์ icons ที่สร้างจากโลโก้บริษัทที่นี่

## รายการไฟล์ที่ต้องมี:

```
icons/
├── icon-16.png    (16x16px)   - Favicon
├── icon-32.png    (32x32px)   - Favicon
├── icon-72.png    (72x72px)   - iOS
├── icon-96.png    (96x96px)   - Android
├── icon-128.png   (128x128px) - Chrome
├── icon-144.png   (144x144px) - Windows
├── icon-152.png   (152x152px) - iOS
├── icon-192.png   (192x192px) - Android (สำคัญ!)
├── icon-384.png   (384x384px) - Chrome
└── icon-512.png   (512x512px) - Splash (สำคัญ!)
```

## วิธีสร้าง Icons:

### วิธีที่ 1: ใช้ Script (ง่ายที่สุด)

```bash
# 1. วาง logo.png (1024x1024px) ในโฟลเดอร์หลัก
# 2. รันคำสั่ง:
bash generate-icons.sh
```

### วิธีที่ 2: ใช้ Online Tool

1. ไปที่: https://realfavicongenerator.net/
2. อัพโหลดโลโก้ของคุณ
3. ดาวน์โหลด icons ที่สร้างแล้ว
4. วางในโฟลเดอร์นี้

### วิธีที่ 3: ใช้ ImageMagick

```bash
convert logo.png -resize 72x72 icons/icon-72.png
convert logo.png -resize 96x96 icons/icon-96.png
convert logo.png -resize 128x128 icons/icon-128.png
convert logo.png -resize 144x144 icons/icon-144.png
convert logo.png -resize 152x152 icons/icon-152.png
convert logo.png -resize 192x192 icons/icon-192.png
convert logo.png -resize 384x384 icons/icon-384.png
convert logo.png -resize 512x512 icons/icon-512.png
```

## คำแนะนำ:

- ✅ ใช้ไฟล์ PNG แบบ transparent background
- ✅ ขนาดต้นฉบับควรเป็น 1024x1024px
- ✅ Icon ควรเป็นรูปสี่เหลี่ยมจัตุรัส
- ✅ เนื้อหาในไอคอนควรอยู่ตรงกลาง
- ✅ icon-192.png และ icon-512.png **จำเป็น** สำหรับ PWA

## ตัวอย่าง Placeholder:

ถ้ายังไม่มีโลโก้ สามารถใช้ emoji หรือตัวอักษรแทนชั่วคราว:

```
🔧 - Press Systems
📋 - NCR System  
✓ - Quality
```

หรือใช้ online tool สร้าง placeholder:
- https://via.placeholder.com/512x512/3b82f6/ffffff?text=NCR

---

**หมายเหตุ:** Icons เหล่านี้จะถูกแสดงเมื่อ:
- ติดตั้ง PWA บน Home Screen
- แสดงใน Tab browser
- แสดงใน Task Switcher
- แสดงใน Splash Screen

ดังนั้นควรใช้โลโก้ที่มีคุณภาพและสื่อความหมายของระบบชัดเจน
