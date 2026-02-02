'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { db } from './firebase';
import {
  collection,
  doc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore';
import type { Table, Game, Product, Announcement, ShopInfo, Reservation } from '@/types';

interface DataContextType {
  tables: Table[];
  games: Game[];
  products: Product[];
  announcements: Announcement[];
  shopInfo: ShopInfo | null;
  reservations: Reservation[];
  loading: boolean;
  updateTables: (tables: Table[]) => void;
  updateGames: (games: Game[]) => void;
  updateProducts: (products: Product[]) => void;
  updateAnnouncements: (announcements: Announcement[]) => void;
  updateShopInfo: (shopInfo: ShopInfo) => void;
  addTable: (table: Omit<Table, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTable: (id: string, table: Partial<Table>) => Promise<void>;
  deleteTable: (id: string) => Promise<void>;
  addGame: (game: Omit<Game, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateGame: (id: string, game: Partial<Game>) => Promise<void>;
  deleteGame: (id: string) => Promise<void>;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addAnnouncement: (announcement: Omit<Announcement, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateAnnouncement: (id: string, announcement: Partial<Announcement>) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;
  addReservation: (reservation: Omit<Reservation, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateReservation: (id: string, reservation: Partial<Reservation>) => Promise<void>;
  deleteReservation: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Helper function to convert Firestore data to app format
const convertTimestamp = (data: any) => {
  if (data.createdAt instanceof Timestamp) {
    data.createdAt = data.createdAt.toDate();
  } else if (data.createdAt && typeof data.createdAt === 'string') {
    data.createdAt = new Date(data.createdAt);
  }

  if (data.updatedAt instanceof Timestamp) {
    data.updatedAt = data.updatedAt.toDate();
  } else if (data.updatedAt && typeof data.updatedAt === 'string') {
    data.updatedAt = new Date(data.updatedAt);
  }

  if (data.publishDate instanceof Timestamp) {
    data.publishDate = data.publishDate.toDate();
  } else if (data.publishDate && typeof data.publishDate === 'string') {
    data.publishDate = new Date(data.publishDate);
  }

  if (data.date instanceof Timestamp) {
    data.date = data.date.toDate();
  } else if (data.date && typeof data.date === 'string') {
    data.date = new Date(data.date);
  }

  return data;
};

export function DataProvider({ children }: { children: ReactNode }) {
  const [tables, setTables] = useState<Table[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [shopInfo, setShopInfo] = useState<ShopInfo | null>(null);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  // Real-time listeners for Firestore collections
  useEffect(() => {
    let hasUnsubscribed = false;

    const unsubscribeTables = onSnapshot(collection(db, 'tables'), (snapshot) => {
      if (hasUnsubscribed) return;
      const tablesData = snapshot.docs.map((doc) => {
        const data = convertTimestamp({ id: doc.id, ...doc.data() });
        return data as Table;
      });
      console.log('📋 Tables loaded:', tablesData.length);
      setTables(tablesData);
    });

    const unsubscribeGames = onSnapshot(collection(db, 'games'), (snapshot) => {
      if (hasUnsubscribed) return;
      const gamesData = snapshot.docs.map((doc) => {
        const data = convertTimestamp({ id: doc.id, ...doc.data() });
        return data as Game;
      });
      console.log('🎲 Games loaded:', gamesData.length);
      setGames(gamesData);
    });

    const unsubscribeProducts = onSnapshot(collection(db, 'products'), (snapshot) => {
      if (hasUnsubscribed) return;
      const productsData = snapshot.docs.map((doc) => {
        const data = convertTimestamp({ id: doc.id, ...doc.data() });
        return data as Product;
      });
      console.log('🎁 Products loaded:', productsData.length);
      setProducts(productsData);
    });

    const unsubscribeAnnouncements = onSnapshot(
      query(collection(db, 'announcements'), orderBy('publishDate', 'desc')),
      (snapshot) => {
        if (hasUnsubscribed) return;
        const announcementsData = snapshot.docs.map((doc) => {
          const data = convertTimestamp({ id: doc.id, ...doc.data() });
          return data as Announcement;
        });
        console.log('📢 Announcements loaded:', announcementsData.length);
        setAnnouncements(announcementsData);
      }
    );

    const unsubscribeShopInfo = onSnapshot(doc(db, 'shopInfo', 'shop-info'), (snapshot) => {
      if (hasUnsubscribed) return;
      if (snapshot.exists()) {
        const data = convertTimestamp({ id: snapshot.id, ...snapshot.data() });
        console.log('🏪 Shop info loaded');
        setShopInfo(data as ShopInfo);
      } else {
        console.log('🏪 Shop info not found');
      }
    });

    const unsubscribeReservations = onSnapshot(
      query(collection(db, 'reservations'), orderBy('date', 'desc')),
      (snapshot) => {
        if (hasUnsubscribed) return;
        const reservationsData = snapshot.docs.map((doc) => {
          const data = convertTimestamp({ id: doc.id, ...doc.data() });
          return data as Reservation;
        });
        console.log('📅 Reservations loaded:', reservationsData.length);
        setReservations(reservationsData);
      }
    );

    // Set loading to false after listeners are set up
    // This ensures the UI renders even if data hasn't arrived yet
    const timer = setTimeout(() => {
      setLoading(false);
    }, 100);

    // Cleanup listeners on unmount
    return () => {
      hasUnsubscribed = true;
      clearTimeout(timer);
      unsubscribeTables();
      unsubscribeGames();
      unsubscribeProducts();
      unsubscribeAnnouncements();
      unsubscribeShopInfo();
      unsubscribeReservations();
    };
  }, []);

  // CRUD Operations for Tables
  const addTable = async (table: Omit<Table, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await addDoc(collection(db, 'tables'), {
        ...table,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error adding table:', error);
      throw error;
    }
  };

  const updateTable = async (id: string, table: Partial<Table>) => {
    try {
      const docRef = doc(db, 'tables', id);
      await updateDoc(docRef, {
        ...table,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error updating table:', error);
      throw error;
    }
  };

  const deleteTable = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'tables', id));
    } catch (error) {
      console.error('Error deleting table:', error);
      throw error;
    }
  };

  // CRUD Operations for Games
  const addGame = async (game: Omit<Game, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await addDoc(collection(db, 'games'), {
        ...game,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error adding game:', error);
      throw error;
    }
  };

  const updateGame = async (id: string, game: Partial<Game>) => {
    try {
      const docRef = doc(db, 'games', id);
      await updateDoc(docRef, {
        ...game,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error updating game:', error);
      throw error;
    }
  };

  const deleteGame = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'games', id));
    } catch (error) {
      console.error('Error deleting game:', error);
      throw error;
    }
  };

  // CRUD Operations for Products
  const addProduct = async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await addDoc(collection(db, 'products'), {
        ...product,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error adding product:', error);
      throw error;
    }
  };

  const updateProduct = async (id: string, product: Partial<Product>) => {
    try {
      const docRef = doc(db, 'products', id);
      await updateDoc(docRef, {
        ...product,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  };

  // CRUD Operations for Announcements
  const addAnnouncement = async (announcement: Omit<Announcement, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await addDoc(collection(db, 'announcements'), {
        ...announcement,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error adding announcement:', error);
      throw error;
    }
  };

  const updateAnnouncement = async (id: string, announcement: Partial<Announcement>) => {
    try {
      const docRef = doc(db, 'announcements', id);
      await updateDoc(docRef, {
        ...announcement,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error updating announcement:', error);
      throw error;
    }
  };

  const deleteAnnouncement = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'announcements', id));
    } catch (error) {
      console.error('Error deleting announcement:', error);
      throw error;
    }
  };

  // CRUD Operations for Reservations
  const addReservation = async (reservation: Omit<Reservation, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await addDoc(collection(db, 'reservations'), {
        ...reservation,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error adding reservation:', error);
      throw error;
    }
  };

  const updateReservation = async (id: string, reservation: Partial<Reservation>) => {
    try {
      const docRef = doc(db, 'reservations', id);
      await updateDoc(docRef, {
        ...reservation,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error updating reservation:', error);
      throw error;
    }
  };

  const deleteReservation = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'reservations', id));
    } catch (error) {
      console.error('Error deleting reservation:', error);
      throw error;
    }
  };

  // Legacy update functions (for backward compatibility)
  const updateTables = (newTables: Table[]) => {
    // This is handled by real-time updates now
    console.warn('updateTables is deprecated. Use CRUD operations instead.');
  };

  const updateGames = (newGames: Game[]) => {
    console.warn('updateGames is deprecated. Use CRUD operations instead.');
  };

  const updateProducts = (newProducts: Product[]) => {
    console.warn('updateProducts is deprecated. Use CRUD operations instead.');
  };

  const updateAnnouncements = (newAnnouncements: Announcement[]) => {
    console.warn('updateAnnouncements is deprecated. Use CRUD operations instead.');
  };

  const updateShopInfo = async (newShopInfo: ShopInfo) => {
    try {
      await setDoc(doc(db, 'shopInfo', 'shop-info'), {
        ...newShopInfo,
        updatedAt: new Date(),
      }, { merge: true });
    } catch (error) {
      console.error('Error updating shop info:', error);
      throw error;
    }
  };

  return (
    <DataContext.Provider
      value={{
        tables,
        games,
        products,
        announcements,
        shopInfo,
        reservations,
        loading,
        updateTables,
        updateGames,
        updateProducts,
        updateAnnouncements,
        updateShopInfo,
        addTable,
        updateTable,
        deleteTable,
        addGame,
        updateGame,
        deleteGame,
        addProduct,
        updateProduct,
        deleteProduct,
        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        addReservation,
        updateReservation,
        deleteReservation,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
