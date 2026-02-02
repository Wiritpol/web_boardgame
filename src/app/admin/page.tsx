'use client';

import { useEffect, useState } from 'react';
import { LayoutDashboard, Table, Calendar, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/components/admin/admin-layout';
import { useData } from '@/lib/data-context';
import { format } from 'date-fns';
import { th } from 'date-fns/locale';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { tables, games, products, reservations } = useData();

  // Calculate today's reservations
  const todayReservations = reservations.filter(r => {
    try {
      const reservationDate = r.date instanceof Date ? r.date : new Date(r.date);
      const today = new Date();
      const isValidDate = !isNaN(reservationDate.getTime());
      return isValidDate && reservationDate.toDateString() === today.toDateString() && r.status !== 'cancelled';
    } catch (e) {
      return false;
    }
  });

  // Calculate active tables
  const activeTables = tables.filter(t => t.isActive);

  // Calculate active games
  const activeGames = games.filter(g => g.isInStock);

  // Calculate active products
  const activeProducts = products.filter(p => p.isInStock);

  const stats = [
    {
      name: 'โต๊ะทั้งหมด',
      value: tables.length.toString(),
      subtext: `ใช้งาน ${activeTables.length} โต๊ะ`,
      icon: Table,
      color: 'bg-blue-500',
      href: '/admin/tables',
    },
    {
      name: 'การจองวันนี้',
      value: todayReservations.length.toString(),
      subtext: `รอยืนยัน ${todayReservations.filter(r => r.status === 'pending').length} รายการ`,
      icon: Calendar,
      color: 'bg-green-500',
      href: '/admin/reservations',
    },
    {
      name: 'บอร์ดเกม',
      value: games.length.toString(),
      subtext: `มีสินค้า ${activeGames.length} เกม`,
      icon: '🎲',
      color: 'bg-purple-500',
      href: '/admin/games',
    },
    {
      name: 'สินค้า',
      value: products.length.toString(),
      subtext: `มีสินค้า ${activeProducts.length} รายการ`,
      icon: '🎁',
      color: 'bg-orange-500',
      href: '/admin/products',
    },
  ];

  // Get recent activities from latest reservations
  const recentActivities = reservations
    .filter(r => r.status !== 'cancelled')
    .sort((a, b) => {
      const aTime = a.createdAt instanceof Date ? a.createdAt.getTime() : 0;
      const bTime = b.createdAt instanceof Date ? b.createdAt.getTime() : 0;
      return bTime - aTime;
    })
    .slice(0, 5)
    .map((r) => {
      const table = tables.find(t => t.id === r.tableId);
      const timeDiff = getTimeAgo(r.createdAt);

      // Safe date formatting
      let dateStr = 'ไม่ระบุ';
      try {
        const dateObj = r.date instanceof Date ? r.date : new Date(r.date);
        if (!isNaN(dateObj.getTime())) {
          dateStr = format(dateObj, 'd MMM', { locale: th });
        }
      } catch (e) {
        console.error('Date formatting error:', e);
      }

      return {
        id: r.id,
        text: `${r.customerName} จอง ${table?.name || r.tableId} วันที่ ${dateStr} เวลา ${r.startTime} - ${r.endTime}`,
        time: timeDiff,
      };
    });

  // Helper function to get time ago
  function getTimeAgo(date: Date): string {
    if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
      return 'ไม่ระบุ';
    }

    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);

    if (seconds < 60) {
      return 'เมื่อสักครู่';
    } else if (seconds < 3600) {
      const minutes = Math.floor(seconds / 60);
      return `${minutes} นาทีที่แล้ว`;
    } else if (seconds < 86400) {
      const hours = Math.floor(seconds / 3600);
      return `${hours} ชั่วโมงที่แล้ว`;
    } else {
      const days = Math.floor(seconds / 86400);
      return `${days} วันที่แล้ว`;
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Welcome */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">ยินดีต้อนรับ Admin</h2>
          <p className="text-gray-700">ภาพรวมร้านบอร์ดเกมของคุณ</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.name}
              onClick={() => router.push(stat.href)}
              className="bg-white rounded-lg shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  {stat.subtext && (
                    <p className="text-xs text-gray-600 mt-1">{stat.subtext}</p>
                  )}
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  {typeof stat.icon === 'string' ? (
                    <span className="text-2xl">{stat.icon}</span>
                  ) : (
                    <stat.icon className="h-6 w-6 text-gray-600" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">จัดการข้อมูล</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => router.push('/admin/tables')}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
            >
              <Table className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <span className="text-sm font-medium text-gray-900">จัดการโต๊ะ</span>
            </button>
            <button
              onClick={() => router.push('/admin/announcements')}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
            >
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <span className="text-sm font-medium text-gray-900">สร้างประกาศ</span>
            </button>
            <button
              onClick={() => router.push('/admin/games')}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
            >
              <span className="text-2xl">🎲</span>
              <p className="text-sm font-medium text-gray-900 mt-1">เพิ่มเกม</p>
            </button>
            <button
              onClick={() => router.push('/admin/products')}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
            >
              <span className="text-2xl">🎁</span>
              <p className="text-sm font-medium text-gray-900 mt-1">เพิ่มสินค้า</p>
            </button>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">การจองล่าสุด</h3>
          {recentActivities.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">ยังไม่มีการจอง</p>
            </div>
          ) : (
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 pb-3 border-b border-gray-100 last:border-0">
                  <div className="flex-shrink-0 w-2 h-2 mt-2 bg-orange-600 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.text}</p>
                    <p className="text-xs text-gray-600 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
