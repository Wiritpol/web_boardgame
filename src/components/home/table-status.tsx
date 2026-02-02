'use client';

import { useMemo } from 'react';
import { useData } from '@/lib/data-context';
import { format } from 'date-fns';

export default function TableStatus() {
  const { tables, reservations, loading } = useData();

  // Calculate today's table status
  const status = useMemo(() => {
    const today = new Date();
    const todayDateStr = today.toDateString();

    // Count total active tables
    const total = tables.filter(t => t.isActive).length;

    // Count tables with reservations today
    const reservedTables = new Set();
    reservations.forEach(r => {
      const reservationDate = r.date instanceof Date ? r.date : new Date(r.date);
      const isSameDate = reservationDate.toDateString() === todayDateStr;
      const isNotCancelled = r.status !== 'cancelled';
      if (isSameDate && isNotCancelled) {
        reservedTables.add(r.tableId);
      }
    });

    const reserved = reservedTables.size;
    const available = total - reserved;

    return { total, available, reserved };
  }, [tables, reservations]);

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-200 rounded-lg h-32"></div>
          ))}
        </div>
      </div>
    );
  }

  const stats = [
    { name: 'โต๊ะทั้งหมด', value: status.total, icon: '🎯', color: 'bg-orange-50 text-orange-700 border-orange-200' },
    { name: 'ว่างวันนี้', value: status.available, icon: '✅', color: 'bg-green-50 text-green-700 border-green-200' },
    { name: 'จองแล้ว', value: status.reserved, icon: '📅', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className={`${stat.color} border-2 rounded-2xl p-8 text-center transition-all hover:scale-105 hover:shadow-lg`}
        >
          <div className="text-5xl mb-3">{stat.icon}</div>
          <div className="text-4xl font-bold mb-2">{stat.value}</div>
          <div className="text-sm font-medium opacity-90">{stat.name}</div>
        </div>
      ))}
    </div>
  );
}
