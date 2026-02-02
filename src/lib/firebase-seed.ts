import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import {
  collection,
  addDoc,
  setDoc,
  doc,
  getDocs,
  deleteDoc,
} from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { demoTables, demoGames, demoProducts, demoAnnouncements, demoShopInfo } from '@/data/seed';

// Initialize Firebase
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// สร้าง admin user ใน Firebase Authentication
export async function createAdminUser(email: string, password: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log('Admin user created:', userCredential.user.email);
    return userCredential.user;
  } catch (error: any) {
    if (error.code === 'auth/email-already-in-use') {
      console.log('ℹ️  Admin user already exists, skipping...');
      // Don't throw error, just continue
      return null;
    } else {
      console.error('Error creating admin user:', error);
      throw error;
    }
  }
}

// Seed tables
export async function seedTables() {
  console.log('📋 Seeding tables...');
  const tablesRef = collection(db, 'tables');

  // เคลียร์ข้อมูลเก่าออกก่อน
  const snapshot = await getDocs(tablesRef);
  snapshot.forEach((doc) => deleteDoc(doc.ref));

  // เพิ่มข้อมูลใหม่
  for (const table of demoTables) {
    await addDoc(tablesRef, {
      ...table,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  console.log(`✅ Seeded ${demoTables.length} tables`);
}

// Seed games
export async function seedGames() {
  console.log('🎲 Seeding games...');
  const gamesRef = collection(db, 'games');

  // เคลียร์ข้อมูลเก่า
  const snapshot = await getDocs(gamesRef);
  snapshot.forEach((doc) => deleteDoc(doc.ref));

  // เพิ่มข้อมูลใหม่
  for (const game of demoGames) {
    await addDoc(gamesRef, {
      ...game,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  console.log(`✅ Seeded ${demoGames.length} games`);
}

// Seed products
export async function seedProducts() {
  console.log('🎁 Seeding products...');
  const productsRef = collection(db, 'products');

  // เคลียร์ข้อมูลเก่า
  const snapshot = await getDocs(productsRef);
  snapshot.forEach((doc) => deleteDoc(doc.ref));

  // เพิ่มข้อมูลใหม่
  for (const product of demoProducts) {
    await addDoc(productsRef, {
      ...product,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  console.log(`✅ Seeded ${demoProducts.length} products`);
}

// Seed announcements
export async function seedAnnouncements() {
  console.log('📢 Seeding announcements...');
  const announcementsRef = collection(db, 'announcements');

  // เคลียร์ข้อมูลเก่า
  const snapshot = await getDocs(announcementsRef);
  snapshot.forEach((doc) => deleteDoc(doc.ref));

  // เพิ่มข้อมูลใหม่
  for (const announcement of demoAnnouncements) {
    await addDoc(announcementsRef, {
      ...announcement,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  console.log(`✅ Seeded ${demoAnnouncements.length} announcements`);
}

// Seed shop info
export async function seedShopInfo() {
  console.log('🏪 Seeding shop info...');
  const shopInfoRef = doc(db, 'shopInfo', 'shop-info');

  await setDoc(shopInfoRef, {
    ...demoShopInfo,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  console.log('✅ Seeded shop info');
}

// Seed ทั้งหมด
export async function seedAll() {
  try {
    console.log('🚀 Starting seed process...');

    // สร้าง admin user
    await createAdminUser('admin@boardgamecafe.com', 'admin123');

    // Seed ข้อมูล
    await seedTables();
    await seedGames();
    await seedProducts();
    await seedAnnouncements();
    await seedShopInfo();

    console.log('🎉 Seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    throw error;
  }
}

// คำสั่งสำหรับรัน script
// npx tsx src/lib/firebase-seed.ts

seedAll().catch(console.error);
