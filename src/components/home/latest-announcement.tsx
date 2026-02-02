'use client';

import Link from 'next/link';
import { useData } from '@/lib/data-context';
import { format } from 'date-fns';
import { th } from 'date-fns/locale';

export default function LatestAnnouncement() {
  const { announcements, loading } = useData();

  // Get the latest active announcement
  const latestAnnouncement = announcements
    .filter(a => a.isActive)
    .sort((a, b) => {
      const aTime = a.publishDate instanceof Date ? a.publishDate.getTime() : 0;
      const bTime = b.publishDate instanceof Date ? b.publishDate.getTime() : 0;
      return bTime - aTime;
    })[0];

  if (loading) {
    return (
      <div className="animate-pulse bg-gray-200 rounded-lg h-40"></div>
    );
  }

  if (!latestAnnouncement) {
    return (
      <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 text-center">
        <p className="text-gray-700">ยังไม่มีประกาศ</p>
      </div>
    );
  }

  const typeColors: Record<string, string> = {
    promotion: 'bg-yellow-500',
    event: 'bg-blue-500',
    closure: 'bg-red-500',
    general: 'bg-gray-500',
  };

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 border-2 border-orange-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-gradient-to-r from-orange-600 to-amber-600 text-gray-600 text-xs px-3 py-1.5 rounded-full font-semibold shadow-sm">
              ประกาศล่าสุด
            </span>
            <span className="text-sm text-gray-700 font-medium">
              {format(latestAnnouncement.publishDate, 'd MMM yyyy', { locale: th })}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            {latestAnnouncement.title}
          </h3>
          <p className="text-gray-700 mb-4 leading-relaxed">{latestAnnouncement.content}</p>
        </div>
      </div>
      <Link
        href="/announcements"
        className="inline-flex items-center text-orange-600 hover:text-orange-700 font-semibold transition-colors group"
      >
        ดูประกาศทั้งหมด
        <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
      </Link>
    </div>
  );
}
