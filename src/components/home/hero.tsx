'use client';

import Link from 'next/link';
import { useData } from '@/lib/data-context';

export default function Hero() {
  const { shopInfo } = useData();

  // Default hero content
  const defaultHero = {
    title: 'Board Game Cafe',
    subtitle: 'จองโต๊ะออนไลน์ง่ายๆ ตลอด 24 ชั่วโมง',
    description: 'บรรยากาศดี มีบอร์ดเกมให้เลือกเล่นมากกว่า 100 เกม\nพร้อมเครื่องดื่มและขนมอร่อย',
    primaryButtonText: 'จองโต๊ะเลย',
    secondaryButtonText: 'เกี่ยวกับเรา',
  };

  const hero = shopInfo?.heroContent || defaultHero;

  return (
    <div className="relative bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500 text-gray-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center">
          <div className="mb-6">
            <span className="text-7xl">🎲</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            {hero.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-orange-50 font-medium">
            {hero.subtitle}
          </p>
          <p className="text-lg mb-12 text-orange-100 max-w-2xl mx-auto leading-relaxed whitespace-pre-line">
            {hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/reservation"
              className="inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-lg font-semibold text-orange-600 shadow-xl hover:shadow-2xl hover:bg-orange-50 transition-all hover:scale-105"
            >
              {hero.primaryButtonText}
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border-2 border-white/30 px-10 py-4 text-lg font-semibold text-gray-600 hover:bg-white hover:text-orange-600 transition-all hover:scale-105"
            >
              {hero.secondaryButtonText}
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative wave pattern */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </div>
  );
}
