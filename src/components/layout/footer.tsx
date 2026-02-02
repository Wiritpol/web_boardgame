import Link from 'next/link';
import { Facebook, MessageCircle, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🎲</span>
              <h3 className="text-xl font-bold text-gray-600">Board Game Cafe</h3>
            </div>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              ร้านบอร์ดเกมที่คุณสามารถจองโต๊ะออนไลน์ได้<br />
              เรามีบอร์ดเกมให้เลือกเล่นมากกว่า 100 เกม<br />
              บรรยากาศดี อาหารและเครื่องดื่มอร่อย
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/boardgamecafe"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-orange-600 transition-colors group"
              >
                <Facebook className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://line.me/ti/p/@boardgamecafe"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-orange-600 transition-colors group"
              >
                <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-600 mb-6">เมนูลัด</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-gray-600 hover:text-orange-500 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  เกี่ยวกับร้าน
                </Link>
              </li>
              <li>
                <Link href="/reservation" className="text-sm text-gray-600 hover:text-orange-500 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  จองโต๊ะ
                </Link>
              </li>
              <li>
                <Link href="/announcements" className="text-sm text-gray-600 hover:text-orange-500 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  ประกาศ
                </Link>
              </li>
              <li>
                <Link href="/games" className="text-sm text-gray-600 hover:text-orange-500 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  บอร์ดเกม
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-sm text-gray-600 hover:text-orange-500 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  สินค้า
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-gray-600 mb-6">ติดต่อเรา</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 group">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 group-hover:bg-orange-600 transition-colors flex-shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">02-123-4567</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 group">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 group-hover:bg-orange-600 transition-colors flex-shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">info@boardgamecafe.example.com</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 group">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 group-hover:bg-orange-600 transition-colors flex-shrink-0">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    123 ถนนสุขุมวิท<br />
                    แขวงคลองตันเหนือ เขตวัฒนา<br />
                    กรุงเทพมหานคร 10110
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-600">
              &copy; {new Date().getFullYear()} Board Game Cafe. All rights reserved.
            </p>
            <p className="text-sm text-gray-600">
              Made with 🎲 and ❤️
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
