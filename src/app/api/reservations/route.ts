import { NextRequest, NextResponse } from 'next/server';

// In production, this would use Firebase Firestore
// For now, we'll use a mock in-memory storage

const reservations: any[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tableId, customerName, customerContact, date, startTime, endTime, peopleCount } = body;

    // Validation
    if (!tableId || !customerName || !customerContact || !date || !startTime || !endTime || !peopleCount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check for conflicts with time ranges
    const conflict = reservations.find(
      (r) =>
        r.tableId === tableId &&
        r.date === date &&
        r.status !== 'cancelled' &&
        startTime < r.endTime &&
        endTime > r.startTime
    );

    if (conflict) {
      return NextResponse.json(
        { error: 'ช่วงเวลานี้ถูกจองแล้ว กรุณาเลือกช่วงเวลาอื่น' },
        { status: 409 }
      );
    }

    // Create reservation
    const reservation = {
      id: `res_${Date.now()}`,
      tableId,
      customerName,
      customerContact,
      date,
      startTime,
      endTime,
      peopleCount,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    reservations.push(reservation);

    return NextResponse.json({
      success: true,
      reservation,
    });
  } catch (error) {
    console.error('Reservation error:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการจอง กรุณาลองใหม่' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    reservations,
  });
}
