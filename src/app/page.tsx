import Hero from '@/components/home/hero';
import TableStatus from '@/components/home/table-status';
import FeaturedGames from '@/components/home/featured-games';
import LatestAnnouncement from '@/components/home/latest-announcement';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Table Status Section */}
        <section className="animate-fade-in">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">สถานะโต๊ะวันนี้</h2>
            <p className="text-lg text-gray-900">ดูสถานะโต๊ะแบบ real-time</p>
          </div>
          <TableStatus />
        </section>

        {/* Quick Actions Section */}
        <section className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-12 border-2 border-orange-200">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">เริ่มต้นอะไรดี?</h2>
            <p className="text-lg text-gray-900">เลือกทำตามที่คุณต้องการได้เลย</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/reservation"
              className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-gray-100 hover:border-orange-300"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">🪑</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">จองโต๊ะ</h3>
              <p className="text-gray-900">จองโต๊ะล่วงหน้าออนไลน์ได้ทันที</p>
            </Link>
            <Link
              href="/games"
              className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-gray-100 hover:border-orange-300"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">🎲</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">ดูเกม</h3>
              <p className="text-gray-900">เลือกดูบอร์ดเกมที่มีให้เล่น</p>
            </Link>
            <Link
              href="/products"
              className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-gray-100 hover:border-orange-300"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">🎁</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">สินค้า</h3>
              <p className="text-gray-900">ดูสินค้าและของที่ระลึกจากร้าน</p>
            </Link>
          </div>
        </section>

        {/* Featured Games Section */}
        <section>
          <FeaturedGames />
        </section>

        {/* Announcement Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">ข่าวสาร & โปรโมชั่น</h2>
            <p className="text-lg text-gray-900">อัปเดตข่าวสารล่าสุดจากร้าน</p>
          </div>
          <LatestAnnouncement />
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl p-12 text-center text-gray-600 shadow-xl">
          <h2 className="text-4xl font-bold mb-4">พร้อมจองโต๊ะแล้วหรือยัง?</h2>
          <p className="text-xl mb-8 text-orange-50 max-w-2xl mx-auto">
            มาเล่นบอร์ดเกมกับเราได้ทันที จองโต๊ะง่ายๆ ผ่านเว็บไซต์
          </p>
          <Link
            href="/reservation"
            className="inline-flex items-center justify-center rounded-full bg-white px-12 py-4 text-lg font-bold text-orange-600 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
          >
            จองโต๊ะเลย →
          </Link>
        </section>
      </div>
    </>
  );
}
