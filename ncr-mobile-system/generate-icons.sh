#!/bin/bash

# ============================================
# NCR System - Icon Generator Script
# ============================================
# สคริปต์นี้ใช้สร้าง App Icons ทุกขนาดจากไฟล์ logo เดียว
# 
# Requirements:
# - ImageMagick (brew install imagemagick หรือ apt-get install imagemagick)
# 
# Usage:
# 1. วาง logo.png (1024x1024px) ไว้ในโฟลเดอร์เดียวกับสคริปต์
# 2. รันคำสั่ง: bash generate-icons.sh
# 3. Icons จะถูกสร้างในโฟลเดอร์ icons/
# ============================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo ""
echo "======================================"
echo "  NCR System - Icon Generator"
echo "======================================"
echo ""

# Check if ImageMagick is installed
if ! command -v convert &> /dev/null; then
    echo -e "${RED}❌ Error: ImageMagick is not installed${NC}"
    echo ""
    echo "Please install ImageMagick first:"
    echo "  macOS:   brew install imagemagick"
    echo "  Ubuntu:  sudo apt-get install imagemagick"
    echo "  Windows: Download from https://imagemagick.org/script/download.php"
    echo ""
    exit 1
fi

# Check if logo file exists
if [ ! -f "logo.png" ]; then
    echo -e "${RED}❌ Error: logo.png not found${NC}"
    echo ""
    echo "Please provide a logo.png file (recommended size: 1024x1024px)"
    echo "Place it in the same directory as this script"
    echo ""
    exit 1
fi

echo -e "${GREEN}✅ ImageMagick found${NC}"
echo -e "${GREEN}✅ logo.png found${NC}"
echo ""

# Create icons directory if it doesn't exist
mkdir -p icons

# Icon sizes to generate
SIZES=(16 32 72 96 128 144 152 192 384 512)

echo "🔧 Generating icons..."
echo ""

# Generate icons
for SIZE in "${SIZES[@]}"; do
    OUTPUT="icons/icon-${SIZE}.png"
    echo "  Creating ${OUTPUT}..."
    
    convert logo.png \
        -resize ${SIZE}x${SIZE} \
        -background none \
        -gravity center \
        -extent ${SIZE}x${SIZE} \
        $OUTPUT
    
    if [ $? -eq 0 ]; then
        echo -e "  ${GREEN}✅ ${OUTPUT} created${NC}"
    else
        echo -e "  ${RED}❌ Failed to create ${OUTPUT}${NC}"
    fi
done

echo ""
echo "======================================"
echo -e "${GREEN}✅ Icon generation complete!${NC}"
echo "======================================"
echo ""
echo "Generated files:"
ls -lh icons/
echo ""
echo "Next steps:"
echo "1. Check icons in the icons/ folder"
echo "2. Update manifest.json if needed"
echo "3. Deploy your app"
echo ""

# Generate favicon.ico (optional, requires both sizes)
if command -v convert &> /dev/null; then
    echo "🔧 Generating favicon.ico..."
    convert icons/icon-16.png icons/icon-32.png favicon.ico
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ favicon.ico created${NC}"
    else
        echo -e "${YELLOW}⚠️  favicon.ico generation skipped${NC}"
    fi
fi

echo ""
echo "🎉 Done!"
echo ""
