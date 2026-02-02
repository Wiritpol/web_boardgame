import type {
  Table,
  Game,
  Product,
  Announcement,
  ShopInfo,
  OpeningHour,
} from '@/types';

// Demo Tables
export const demoTables: Omit<Table, 'id' | 'createdAt' | 'updatedAt'>[] = [
  { name: 'โต๊ะ 1', capacity: 2, isActive: true },
  { name: 'โต๊ะ 2', capacity: 2, isActive: true },
  { name: 'โต๊ะ 3', capacity: 4, isActive: true },
  { name: 'โต๊ะ 4', capacity: 4, isActive: true },
  { name: 'โต๊ะ 5', capacity: 6, isActive: true },
  { name: 'โต๊ะ 6', capacity: 6, isActive: true },
  { name: 'โต๊ะ 7', capacity: 8, isActive: true },
  { name: 'โต๊ะ 8', capacity: 8, isActive: true },
];

// Demo Games
export const demoGames: Omit<Game, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Catan',
    category: 'Strategy',
    minPlayers: 3,
    maxPlayers: 4,
    duration: 60,
    difficulty: 3,
    description: 'เกมสร้างอาณาจักรบนเกาะที่ไม่มีใครอยู่อาศัย ผู้เล่นต้องแข่งขันกันสร้างถนน นิคม และเมือง',
    isInStock: true,
    featured: true,
  },
  {
    name: 'Ticket to Ride',
    category: 'Family',
    minPlayers: 2,
    maxPlayers: 5,
    duration: 45,
    difficulty: 2,
    description: 'เกมสร้างเส้นทางรถไฟข้ามประเทศ สะสมการ์ดและเชื่อมต่อเมืองต่างๆ',
    isInStock: true,
    featured: true,
  },
  {
    name: 'Codenames',
    category: 'Party',
    minPlayers: 4,
    maxPlayers: 8,
    duration: 30,
    difficulty: 1,
    description: 'เกมทายคำศัพท์ แบ่งทีมแข่งกันทายคำจากคำใบ้',
    isInStock: true,
    featured: true,
  },
  {
    name: 'Pandemic',
    category: 'Cooperative',
    minPlayers: 2,
    maxPlayers: 4,
    duration: 45,
    difficulty: 3,
    description: 'เกมร่วมมือกันต่อสู้โรคระบาดทั่วโลก',
    isInStock: true,
    featured: true,
  },
  {
    name: 'Splendor',
    category: 'Strategy',
    minPlayers: 2,
    maxPlayers: 4,
    duration: 30,
    difficulty: 2,
    description: 'เกมสะสมเพชรและพัฒนาการค้า สร้างจักรวรรดิพ่อค้าขาย',
    isInStock: true,
    featured: false,
  },
  {
    name: 'Exploding Kittens',
    category: 'Party',
    minPlayers: 2,
    maxPlayers: 5,
    duration: 15,
    difficulty: 1,
    description: 'เกมไพ่สุดป่วน หลบไม่พ้นตัวตาย!',
    isInStock: true,
    featured: false,
  },
  {
    name: 'Wingspan',
    category: 'Strategy',
    minPlayers: 1,
    maxPlayers: 5,
    duration: 45,
    difficulty: 3,
    description: 'เกมสะสมนกและสร้างถิ่นที่อยู่อาศัยให้นก',
    isInStock: true,
    featured: true,
  },
  {
    name: 'Terraforming Mars',
    category: 'Strategy',
    minPlayers: 1,
    maxPlayers: 5,
    duration: 120,
    difficulty: 4,
    description: 'เกมแข่งขันกันแปลงสภาพดาวอังคารให้เอาอยู่',
    isInStock: true,
    featured: false,
  },
  {
    name: 'The Resistance: Avalon',
    category: 'Party',
    minPlayers: 5,
    maxPlayers: 10,
    duration: 30,
    difficulty: 2,
    description: 'เกมหาเสี้ยนปนเกมี ทรยศและลับๆ สู้กัน',
    isInStock: true,
    featured: false,
  },
  {
    name: 'Azul',
    category: 'Family',
    minPlayers: 2,
    maxPlayers: 4,
    duration: 30,
    difficulty: 2,
    description: 'เกมปูกระเบื้องสวยงาม สะสมแต้มจากการตกแต่งพระราชวัง',
    isInStock: true,
    featured: true,
  },
];

// Demo Products
export const demoProducts: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Catan (Base Game)',
    price: 1450,
    category: 'Board Game',
    description: 'ชุดพื้นฐานเกม Catan ภาษาไทย',
    isInStock: true,
    featured: true,
  },
  {
    name: 'ลูกเต๋า 16mm (ชุด 6 ลูก)',
    price: 150,
    category: 'Dice',
    description: 'ลูกเต๋าคุณภาพดี 6 สี',
    isInStock: true,
    featured: false,
  },
  {
    name: 'Card Sleeves 63.5x88mm',
    price: 120,
    category: 'Card Sleeves',
    description: 'อุปกรณ์กันรอยไพ่ บรรจุ 50 ใบ',
    isInStock: true,
    featured: false,
  },
  {
    name: 'Ticket to Ride: Europe',
    price: 1690,
    category: 'Board Game',
    description: 'ฉบับยุโรป เส้นทางที่หลากหลายและท้าทายขึ้น',
    isInStock: true,
    featured: true,
  },
  {
    name: 'Wingspan (European Expansion)',
    price: 1290,
    category: 'Board Game',
    description: 'ภาคเสริม Wingspan ยุโรป',
    isInStock: true,
    featured: false,
  },
  {
    name: 'Sorteo (การ์ดจัดเรียง)',
    price: 350,
    category: 'Accessory',
    description: 'ช่องใส่การ์ดและ token ช่วยจัดเกมให้เป็นระเบียบ',
    isInStock: true,
    featured: false,
  },
  {
    name: 'Exploding Kittens (Original Edition)',
    price: 690,
    category: 'Board Game',
    description: 'เกมไพ่ฮิต เหมียวระเบิด ฉบับภาษาไทย',
    isInStock: true,
    featured: true,
  },
  {
    name: 'Pandemic (Base Game)',
    price: 1590,
    category: 'Board Game',
    description: 'เกมร่วมมือกันต่อสู้โรคระบาด',
    isInStock: false,
    featured: false,
  },
];

// Demo Announcements
export const demoAnnouncements: Omit<Announcement, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    title: '🎉 โปรโมชั่นเปิดร้านใหม่!',
    content: `ยินดีต้อนรับสู่ Board Game Cafe!

📌 โปรโมชั่นเปิดร้าน:
- ค่าโต๊ะลด 50% ทุกวันจนถึง 30 เม.ย. 2026
- เล่นฟรีเมื่อสั่งเครื่องดื่มครบ 200 บาท
- แลกฟรีเกมเมื่อสะสมคะแนนครบ 10 ครั้ง

📍 ที่อยู่: 123 ถนนสุขุมวิท, กรุงเทพฯ
📞 เบอร์โทร: 02-123-4567

มาร่วมสนุกกับเราได้ที่ร้าน!`,
    type: 'promotion',
    priority: 1,
    isActive: true,
    publishDate: new Date('2026-01-15'),
  },
  {
    title: '🎪 กิจกรรมวันเสาร์: Catan Tournament',
    content: `ร่วมการแข่งขัน Catan ชิงเงินรางวัล!

📅 วันเสาร์ที่ 15 ก.พ. 2026
⏰ เวลา: 13:00 - 18:00 น.
💰 ค่าสมัคร: 200 บาท
🏆 รางวัลชนะเลิศ: 1,000 บาท + บอร์ดเกมฟรี!

สมัครได้ที่ร้านหรือโทร: 02-123-4567
จำกัด 16 ที่นั่งเท่านั้น!`,
    type: 'event',
    priority: 2,
    isActive: true,
    publishDate: new Date('2026-01-20'),
  },
  {
    title: '🆕 เกมใหม่มาแล้ว! Wingspan',
    content: `ร้านเรามีเกม Wingspan ให้บริการแล้ว!

🎯 เกมสร้างถิ่นที่อยู่อาศัยของนก
👥 1-5 ผู้เล่น
⏱️ เวลาเล่น 45 นาที
⭐ ความยาก: 3/5

มาเล่นและสัมผัสประสบการณ์ความสวยงามและกลไกสนุกๆ ได้ที่ร้าน!`,
    type: 'general',
    priority: 3,
    isActive: true,
    publishDate: new Date('2026-01-25'),
  },
];

// Demo Shop Info
export const demoShopInfo: Omit<ShopInfo, 'id' | 'createdAt' | 'updatedAt'> = {
  name: 'Board Game Cafe',
  description: `ร้านบอร์ดเกมแห่งแรกที่คุณสามารถจองโต๊ะออนไลน์ได้!
เรามีบอร์ดเกมให้เลือกเล่นมากกว่า 100 เกม พร้อมทีมงานที่พร้อมแนะนำวิธีการเล่น
ไม่ว่าคุณจะมาคนเดียวหรือมากับเพื่อน เรามีโต๊ะและเกมที่เหมาะกับทุกคน
บรรยากาศดี อาหารและเครื่องดื่มอร่อย พร้อม Wi-Fi ฟรี`,
  address: '123 ถนนสุขุมวิท, แขวงคลองตันเหนือ, เขตวัฒนา, กรุงเทพมหานคร 10110',
  phone: '02-123-4567',
  email: 'info@boardgamecafe.example.com',
  facebookUrl: 'https://facebook.com/boardgamecafe',
  lineUrl: 'https://line.me/ti/p/@boardgamecafe',
  googleMapsUrl: 'https://maps.google.com/?q=Board+Game+Cafe+Bangkok',
  openingHours: [
    { weekday: 'จันทร์ - ศุกร์', hours: '10:00 - 22:00' },
    { weekday: 'เสาร์', hours: '09:00 - 23:00' },
    { weekday: 'อาทิตย์', hours: '09:00 - 22:00' },
  ],
};
