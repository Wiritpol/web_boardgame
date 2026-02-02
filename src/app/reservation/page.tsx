'use client';

import { useState } from 'react';
import { format, addDays, isBefore } from 'date-fns';
import { th } from 'date-fns/locale';
import { Calendar, Users } from 'lucide-react';
import { useData } from '@/lib/data-context';
import type { Table } from '@/types';
import ReservationForm from '@/components/reservation/reservation-form';

export default function ReservationPage() {
  const { tables, addReservation, reservations } = useData();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Generate next 7 days
  const availableDates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

  const handleTableClick = (table: Table) => {
    setSelectedTable(table);
    setShowForm(true);
  };

  const handleReservationSubmit = async (data: {
    customerName: string;
    customerContact: string;
    peopleCount: number;
    startTime: string;
    endTime: string;
  }) => {
    try {
      // Save to Firestore
      await addReservation({
        tableId: selectedTable!.id,
        customerName: data.customerName,
        customerContact: data.customerContact,
        date: selectedDate,
        startTime: data.startTime,
        endTime: data.endTime,
        peopleCount: data.peopleCount,
        status: 'pending',
      });

      return Promise.resolve();
    } catch (error) {
      console.error('Reservation error:', error);
      throw new Error('เกิดข้อผิดพลาดในการจองโต๊ะ กรุณาลองใหม่');
    }
  };

  // Get reserved time ranges for a specific table and date
  const getReservedTimeRanges = (tableId: string) => {
    return reservations
      .filter(r => {
        const isSameTable = r.tableId === tableId;
        const isSameDate = new Date(r.date).toDateString() === selectedDate.toDateString();
        const isNotCancelled = r.status !== 'cancelled';
        return isSameTable && isSameDate && isNotCancelled;
      })
      .map(r => ({
        startTime: r.startTime,
        endTime: r.endTime,
      }));
  };

  // Format time range for display
  const formatTimeRange = (startTime: string, endTime: string) => {
    return `${startTime} - ${endTime}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">จองโต๊ะ</h1>
        <p className="text-lg text-gray-700">เลือกวันที่และโต๊ะที่คุณต้องการจอง</p>
      </div>

      {/* Date Selector */}
      <section className="mb-12">
        <div className="flex items-center mb-4">
          <Calendar className="h-5 w-5 text-orange-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-900">เลือกวันที่</h2>
        </div>
        <div className="flex overflow-x-auto space-x-3 pb-2">
          {availableDates.map((date) => {
            const isSelected = date.toDateString() === selectedDate.toDateString();
            const isToday = date.toDateString() === new Date().toDateString();
            return (
              <button
                key={date.toISOString()}
                onClick={() => setSelectedDate(date)}
                className={`flex-shrink-0 px-6 py-4 rounded-lg text-center transition-all ${
                  isSelected
                    ? 'bg-orange-600 text-gray-600 shadow-lg scale-105'
                    : 'bg-white text-gray-900 hover:bg-orange-50 border border-gray-200'
                }`}
              >
                <div className="text-xs mb-1 opacity-80">
                  {format(date, 'EEE', { locale: th })}
                </div>
                <div className="text-2xl font-bold">
                  {format(date, 'd', { locale: th })}
                </div>
                <div className="text-xs opacity-80">
                  {format(date, 'MMM', { locale: th })}
                </div>
                {isToday && (
                  <div className="text-xs mt-1 font-semibold">วันนี้</div>
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-sm text-gray-700">
          วันที่เลือก: <strong>{format(selectedDate, 'EEEEที่ d MMMM yyyy', { locale: th })}</strong>
        </p>
      </section>

      {/* Tables Grid */}
      <section>
        <div className="flex items-center mb-4">
          <Users className="h-5 w-5 text-orange-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-900">เลือกโต๊ะ</h2>
        </div>

        {tables.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600 text-lg">กำลังโหลดข้อมูลโต๊ะ...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tables.filter(t => t.isActive).map((table) => {
              const reservedTimeRanges = getReservedTimeRanges(table.id);

              return (
                <div
                  key={table.id}
                  onClick={() => handleTableClick(table)}
                  className="bg-white rounded-lg shadow-md overflow-hidden transition-all cursor-pointer hover:shadow-lg hover:scale-105"
                >
                  <div className="h-32 flex items-center justify-center bg-gradient-to-br from-indigo-400 to-orange-500">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">🪑</div>
                      <div className="text-lg font-bold">{table.name}</div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-gray-900 font-medium">
                        {table.capacity} ที่นั่ง
                      </span>
                      {reservedTimeRanges.length > 0 ? (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded font-semibold">
                          จองแล้ว {reservedTimeRanges.length} รายการ
                        </span>
                      ) : (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-semibold">
                          ว่างทั้งวัน
                        </span>
                      )}
                    </div>
                    {reservedTimeRanges.length > 0 && (
                      <div className="text-xs text-gray-600">
                        <div className="font-medium mb-1">ช่วงเวลาที่จองแล้ว:</div>
                        <div className="flex flex-col gap-1">
                          {reservedTimeRanges.map((range, index) => (
                            <span key={index} className="bg-gray-300 px-1.5 py-0.5 rounded text-xs text-gray-900 font-bold">
                              {formatTimeRange(range.startTime, range.endTime)}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Reservation Form Modal */}
      {showForm && selectedTable && (
        <ReservationForm
          table={selectedTable}
          selectedDate={selectedDate}
          onClose={() => {
            setShowForm(false);
            setSelectedTable(null);
          }}
          onSubmit={handleReservationSubmit}
        />
      )}

      {/* Info */}
      <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">📝 ข้อมูลการจอง</h3>
        <ul className="text-sm text-gray-900 space-y-1">
          <li>• ค่าจองโต๊ะ: 50 บาท/ชั่วโมง/คน</li>
          <li>• สามารถเปลี่ยนแปลงหรือยกเลิกได้ล่วงหน้า 2 ชั่วโมง</li>
          <li>• มาช้ากว่า 15 นาที การจองอาจถูกยกเลิก</li>
          <li>• สอบถามรายละเอียดเพิ่มเติม: 02-123-4567</li>
        </ul>
      </div>
    </div>
  );
}
