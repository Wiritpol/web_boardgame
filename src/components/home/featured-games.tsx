'use client';

import Link from 'next/link';
import { useData } from '@/lib/data-context';

export default function FeaturedGames() {
  const { games, loading } = useData();

  // Show first 3 games that are in stock
  const featuredGames = games
    .filter(g => g.isInStock)
    .slice(0, 3);

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="flex justify-between items-center mb-6">
          <div className="h-8 bg-gray-200 rounded w-48"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-200 rounded-lg h-80"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">บอร์ดเกมแนะนำ</h2>
        <Link
          href="/games"
          className="text-orange-600 hover:text-orange-700 font-semibold transition-colors group"
        >
          ดูทั้งหมด
          <span className="ml-1 group-hover:translate-x-1 inline-block transition-transform">→</span>
        </Link>
      </div>
      {featuredGames.length === 0 ? (
        <div className="text-center py-16 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl border-2 border-dashed border-orange-200">
          <p className="text-gray-700 text-lg">ยังไม่มีข้อมูลเกม</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredGames.map((game) => (
            <div
              key={game.id}
              className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100"
            >
              {game.imageUrl ? (
                <img
                  src={game.imageUrl}
                  alt={game.name}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="h-52 bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center">
                  <span className="text-7xl group-hover:scale-110 transition-transform">🎲</span>
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{game.name}</h3>
                <div className="flex flex-wrap gap-2 text-sm text-gray-700">
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-medium">{game.category}</span>
                  <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-medium">
                    {game.minPlayers}-{game.maxPlayers} คน
                  </span>
                  <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full font-medium">{game.duration} นาที</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
