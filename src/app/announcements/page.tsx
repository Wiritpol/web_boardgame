'use client';

import type { Announcement } from '@/types';
import { useData } from '@/lib/data-context';

const typeLabels: Record<Announcement['type'], string> = {
  promotion: 'โปรโมชั่น',
  event: 'กิจกรรม',
  closure: 'ปิดร้าน',
  general: 'ข่าวสาร',
};

const typeColors: Record<Announcement['type'], string> = {
  promotion: 'bg-orange-100 text-orange-900',
  event: 'bg-blue-100 text-blue-900',
  closure: 'bg-red-100 text-red-900',
  general: 'bg-gray-200 text-gray-900',
};

export default function AnnouncementsPage() {
  const { announcements } = useData();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">ประกาศ</h1>
        <p className="text-lg text-gray-700">ข่าวสาร โปรโมชั่น และกิจกรรมจากร้าน</p>
      </div>

      <div className="space-y-6">
        {announcements
          .filter((a) => a.isActive)
          .sort((a, b) => b.publishDate.getTime() - a.publishDate.getTime())
          .map((announcement) => (
          <article
            key={announcement.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            {announcement.imageUrl && (
              <div className="w-full">
                <img
                  src={announcement.imageUrl}
                  alt={announcement.title}
                  className="w-full h-auto object-contain"
                  loading="lazy"
                />
              </div>
            )}
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${typeColors[announcement.type]}`}>
                    {typeLabels[announcement.type]}
                  </span>
                  <span className="text-sm text-gray-700">
                    {announcement.publishDate.toLocaleDateString('th-TH', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {announcement.title}
              </h2>

              <div className="prose prose-gray max-w-none">
                <p className="text-gray-900 whitespace-pre-line">{announcement.content}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {announcements.filter((a) => a.isActive).length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">ไม่มีประกาศในขณะนี้</p>
        </div>
      )}
    </div>
  );
}
