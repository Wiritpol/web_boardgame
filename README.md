# Board Game Cafe - เว็บไซต์จองโต๊ะร้านบอร์ดเกม

เว็บไซต์สำหรับร้านบอร์ดเกม ที่ให้ลูกค้าสามารถดูสถานะโต๊ะและจองโต๊ะออนไลน์ได้

## Features

### หน้าเว็บที่มีอยู่
- **หน้าแรก**: แสดงสถานะโต๊ะแบบ real-time, เกมแนะนำ, ประกาศล่าสุด
- **เกี่ยวกับร้าน**: ข้อมูลร้าน, เวลาเปิดปิด, แผนที่, ช่องทางติดต่อ
- **จองโต๊ะ**: เลือกวันที่และโต๊ะ, ฟอร์มจองพร้อม validation
- **ประกาศ**: ข่าวสาร, โปรโมชั่น, กิจกรรม
- **บอร์ดเกม**: รายการเกมทั้งหมดพร้อม filter
- **สินค้า**: รายการสินค้าที่จำหน่ายพร้อมราคา

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Firebase Firestore (ยังไม่ได้เชื่อมต่อ)
- **Hosting**: Vercel (ฟรี)

## Installation

### 1. Clone repository
```bash
cd /home/wiritpol/web_boardgame
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Firebase (ถ้าต้องการใช้งานจริง)

#### 3.1 สร้าง Firebase Project
1. ไปที่ https://console.firebase.google.com/
2. สร้าง project ใหม่
3. เปิด Firestore Database
4. เปิด Authentication (Email/Password)

#### 3.2 รับ Firebase Config
1. ไปที่ Project Settings > General
2. คัดลอก Firebase config
3. สร้างไฟล์ `.env.local`:
```bash
cp .env.local.example .env.local
```
4. แก้ไข `.env.local` ใส่ค่าจริงจาก Firebase

### 4. Run development server
```bash
npm run dev
```

เปิด browser ที่ http://localhost:3000

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Project Structure

```
web_boardgame/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── page.tsx              # Home page
│   │   ├── about/                # About page
│   │   ├── reservation/          # Reservation page
│   │   ├── announcements/        # Announcements page
│   │   ├── games/                # Board games page
│   │   ├── products/             # Products page
│   │   ├── api/                  # API Routes
│   │   │   └── reservations/     # Reservation API
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Global styles
│   ├── components/
│   │   ├── layout/               # Header, Footer
│   │   ├── home/                 # Home page components
│   │   └── reservation/          # Reservation components
│   ├── lib/
│   │   ├── firebase.ts           # Firebase config
│   │   └── firestore.ts          # Firestore helpers
│   ├── types/                    # TypeScript types
│   └── data/
│       └── seed.ts               # Demo data
├── public/                       # Static files
└── package.json
```

## สถานะปัจจุบัน

### ✅ สำเร็จแล้ว
- [x] Project setup (Next.js + TypeScript + Tailwind)
- [x] Base layout (Header, Footer, Navigation)
- [x] Home page
- [x] About Shop page
- [x] Table Reservation page (พร้อม form)
- [x] Announcements page
- [x] Board Games page
- [x] Shop Products page
- [x] TypeScript types สำหรับทุก model
- [x] Firebase helpers (ยังไม่ได้เชื่อมต่อจริง)
- [x] Demo data

### 🔄 ยังไม่สำเร็จ / ต้องทำต่อ
- [ ] Admin authentication
- [ ] Admin login page
- [ ] Admin CRUD interfaces (Tables, Reservations, Announcements, Games, Products)
- [ ] เชื่อมต่อ Firebase จริง
- [ ] Seed data ลง Firebase
- [ ] Firestore Security Rules
- [ ] Image upload (Firebase Storage)
- [ ] Deploy ไป Vercel

## ขั้นตอนต่อไป

### 1. เชื่อมต่อ Firebase (ถ้าต้องการ)
```bash
# สร้าง seed script และ import data เข้า Firebase
# ดูรายละเอียดใน src/data/seed.ts
```

### 2. สร้าง Admin Features
- Admin login page
- Admin dashboard
- CRUD สำหรับ Tables, Reservations, Announcements, Games, Products

### 3. Deploy ไป Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Demo Data

ตอนนี้เว็บใช้ mock data สำหรับการแสดงผล หากต้องการใช้งานจริง:
1. Setup Firebase
2. Import seed data จาก `src/data/seed.ts`
3. แก้ไข components ให้ดึงข้อมูลจาก Firebase

## Contributing

พัฒนาต่อยอดได้ตามต้องการครับ

## License

MIT
