'use client';

import { MapPin, Clock, Phone, Mail, Facebook, MessageCircle } from 'lucide-react';
import { useData } from '@/lib/data-context';

export default function AboutPage() {
  const { shopInfo } = useData();

  if (!shopInfo) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-12">
          <p className="text-gray-600">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">เกี่ยวกับเรา</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          ร้าน{shopInfo.name}แห่งแรกที่คุณสามารถจองโต๊ะออนไลน์ได้
        </p>
      </div>

      {/* Shop Description */}
      <section className="bg-white rounded-lg shadow-md p-8 mb-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">ยินดีต้อนรับสู่ {shopInfo.name}</h2>
          <div className="prose prose-lg text-gray-700 space-y-4">
            <p>{shopInfo.description}</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Opening Hours */}
        <section className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center mb-6">
            <Clock className="h-6 w-6 text-orange-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">เวลาเปิด-ปิด</h2>
          </div>
          <div className="space-y-3">
            {shopInfo.openingHours && shopInfo.openingHours.length > 0 ? (
              shopInfo.openingHours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                  <span className="font-medium text-gray-900">{schedule.weekday}</span>
                  <span className="text-gray-700">{schedule.hours}</span>
                </div>
              ))
            ) : (
              <p className="text-gray-600">ยังไม่ระบุเวลาเปิด-ปิด</p>
            )}
          </div>
          <p className="text-sm text-gray-600 mt-4">
            * อาจมีการเปลี่ยนแปลงเวลาเปิดปิดในวันหยุดนักขัตฤกษ์
          </p>
        </section>

        {/* Contact */}
        <section className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center mb-6">
            <Phone className="h-6 w-6 text-orange-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">ช่องทางติดต่อ</h2>
          </div>
          <div className="space-y-4">
            <a href={`tel:${shopInfo.phone}`} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 transition-colors">
              <Phone className="h-5 w-5 flex-shrink-0" />
              <div>
                <div className="text-sm text-gray-600">โทรศัพท์</div>
                <div className="font-medium">{shopInfo.phone}</div>
              </div>
            </a>
            {shopInfo.email && (
              <a href={`mailto:${shopInfo.email}`} className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 transition-colors">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-gray-600">อีเมล</div>
                  <div className="font-medium">{shopInfo.email}</div>
                </div>
              </a>
            )}
            {shopInfo.facebookUrl && (
              <a href={shopInfo.facebookUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 transition-colors">
                <Facebook className="h-5 w-5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-gray-600">Facebook</div>
                  <div className="font-medium">Facebook</div>
                </div>
              </a>
            )}
            {shopInfo.lineUrl && (
              <a href={shopInfo.lineUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-gray-700 hover:text-orange-600 transition-colors">
                <MessageCircle className="h-5 w-5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-gray-600">LINE</div>
                  <div className="font-medium">LINE</div>
                </div>
              </a>
            )}
          </div>
        </section>
      </div>

      {/* Location */}
      <section className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-center mb-6">
          <MapPin className="h-6 w-6 text-orange-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900">ที่อยู่ร้าน</h2>
        </div>
        <div className="mb-6">
          <p className="text-gray-700 mb-4 whitespace-pre-line">
            {shopInfo.address}
          </p>
          {shopInfo.googleMapsUrl && (
            <a
              href={shopInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-orange-600 hover:text-orange-700 font-medium"
            >
              ดูแผนที่ →
            </a>
          )}
        </div>
        {shopInfo.googleMapsUrl && (
          <div className="bg-gray-200 rounded-lg overflow-hidden">
            <iframe
              src={shopInfo.googleMapsUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg"
            ></iframe>
          </div>
        )}
      </section>
    </div>
  );
}
