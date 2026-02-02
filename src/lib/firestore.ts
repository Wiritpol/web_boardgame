import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  QuerySnapshot,
  DocumentData,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Table, Reservation, Announcement, Game, Product, ShopInfo } from '@/types';

// Generic collection helpers
export const getCollection = (collectionName: string) => collection(db, collectionName);

export const getDocument = async (collectionName: string, id: string) => {
  const docRef = doc(db, collectionName, id);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
};

export const getDocuments = async (collectionName: string, queryFn?: any) => {
  const q = queryFn ? queryFn(collection(db, collectionName)) : collection(db, collectionName);
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const addDocument = async (collectionName: string, data: any) => {
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return docRef;
};

export const updateDocument = async (collectionName: string, id: string, data: any) => {
  const docRef = doc(db, collectionName, id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: new Date(),
  });
};

export const deleteDocument = async (collectionName: string, id: string) => {
  const docRef = doc(db, collectionName, id);
  await deleteDoc(docRef);
};

// Real-time listener helper
export const listenToCollection = (
  collectionName: string,
  callback: (documents: any[]) => void,
  queryFn?: any
) => {
  const q = queryFn ? queryFn(collection(db, collectionName)) : collection(db, collectionName);
  return onSnapshot(q, (snapshot: QuerySnapshot<DocumentData>) => {
    const documents = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    callback(documents);
  });
};

// Table specific helpers
export const getTables = () => getDocuments('tables');

export const listenToTables = (callback: (tables: Table[]) => void) =>
  listenToCollection('tables', callback, (col: any) => query(col, orderBy('capacity')));

export const getActiveTables = () =>
  getDocuments('tables', (col: any) => query(col, where('isActive', '==', true)));

// Reservation specific helpers
export const getReservations = () => getDocuments('reservations', (col: any) =>
  query(col, orderBy('date', 'desc'))
);

export const getReservationsByDate = (date: Date) => {
  const dateStr = date.toISOString().split('T')[0];
  return getDocuments('reservations', (col: any) =>
    query(col, where('date', '>=', new Date(dateStr)), where('date', '<', new Date(dateStr + 'T23:59:59')))
  );
};

export const checkReservationConflict = async (
  tableId: string,
  date: Date,
  startTime: string,
  endTime: string
) => {
  const reservations = await getDocuments('reservations', (col: any) =>
    query(
      col,
      where('tableId', '==', tableId),
      where('date', '==', date),
      where('status', '!=', 'cancelled')
    )
  );

  // Check if any existing reservation overlaps with the new time range
  return reservations.some((r: any) => {
    const existingStart = r.startTime;
    const existingEnd = r.endTime;

    // Check for time overlap
    // Two time ranges overlap if:
    // - New range starts before existing range ends AND
    // - New range ends after existing range starts
    return (
      startTime < existingEnd &&
      endTime > existingStart
    );
  });
};

export const getTableReservations = (tableId: string, date: Date) => {
  const dateStr = date.toISOString().split('T')[0];
  return getDocuments('reservations', (col: any) =>
    query(
      col,
      where('tableId', '==', tableId),
      where('date', '>=', new Date(dateStr)),
      where('date', '<', new Date(dateStr + 'T23:59:59'))
    )
  );
};

// Announcement specific helpers
export const getActiveAnnouncements = () =>
  getDocuments('announcements', (col: any) =>
    query(col, where('isActive', '==', true), orderBy('publishDate', 'desc'))
  );

// Game specific helpers
export const getGames = () => getDocuments('games', (col: any) => query(col, orderBy('name')));

export const getFeaturedGames = () =>
  getDocuments('games', (col: any) =>
    query(col, where('featured', '==', true), where('isInStock', '==', true))
  );

// Product specific helpers
export const getProducts = () => getDocuments('products', (col: any) => query(col, orderBy('name')));

export const getFeaturedProducts = () =>
  getDocuments('products', (col: any) =>
    query(col, where('featured', '==', true), where('isInStock', '==', true))
  );

// ShopInfo specific helpers
export const getShopInfo = async () => {
  return await getDocument('shopInfo', 'shop-info') as ShopInfo | null;
};
