export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Reservation {
  id: string;
  tableId: string;
  customerName: string;
  customerContact: string;
  date: Date;
  timeSlot: string;
  peopleCount: number;
  status: ReservationStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReservationFormData {
  tableId: string;
  customerName: string;
  customerContact: string;
  date: Date;
  timeSlot: string;
  peopleCount: number;
}

export type TimeSlot = {
  id: string;
  label: string;
  startHour: number;
  endHour: number;
};

export const TIME_SLOTS: TimeSlot[] = [
  { id: '10:00-12:00', label: '10:00 - 12:00', startHour: 10, endHour: 12 },
  { id: '12:00-14:00', label: '12:00 - 14:00', startHour: 12, endHour: 14 },
  { id: '14:00-16:00', label: '14:00 - 16:00', startHour: 14, endHour: 16 },
  { id: '16:00-18:00', label: '16:00 - 18:00', startHour: 16, endHour: 18 },
  { id: '18:00-20:00', label: '18:00 - 20:00', startHour: 18, endHour: 20 },
  { id: '20:00-22:00', label: '20:00 - 22:00', startHour: 20, endHour: 22 },
];
