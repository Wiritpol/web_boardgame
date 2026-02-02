'use client';

import { useState } from 'react';
import type { Game, GameCategory } from '@/types';
import { useData } from '@/lib/data-context';

const categories: GameCategory[] = ['Party', 'Strategy', 'Family', 'Cooperative', 'Card', 'Dice', 'Other'];

export default function GamesPage() {
  const { games } = useData();
  const [selectedCategory, setSelectedCategory] = useState<GameCategory | 'All'>('All');
  const [selectedPlayers, setSelectedPlayers] = useState<string>('All');

  const filteredGames = games.filter((game) => {
    if (selectedCategory !== 'All' && game.category !== selectedCategory) return false;
    if (selectedPlayers === '2' && game.minPlayers > 2) return false;
    if (selectedPlayers === '3-4' && (game.minPlayers > 4 || game.maxPlayers < 3)) return false;
    if (selectedPlayers === '5+' && game.maxPlayers < 5) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">บอร์ดเกม</h1>
        <p className="text-lg text-gray-700">เกมบอร์ดเกมที่เรามีให้บริการ</p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">หมวดหมู่</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as GameCategory | 'All')}
            className="block w-40 rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
          >
            <option value="All">ทั้งหมด</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">จำนวนผู้เล่น</label>
          <select
            value={selectedPlayers}
            onChange={(e) => setSelectedPlayers(e.target.value)}
            className="block w-40 rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
          >
            <option value="All">ทั้งหมด</option>
            <option value="2">2 คน</option>
            <option value="3-4">3-4 คน</option>
            <option value="5+">5 คนขึ้น</option>
          </select>
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredGames.map((game) => (
          <div
            key={game.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            {game.imageUrl ? (
              <img
                src={game.imageUrl}
                alt={game.name}
                className="w-full h-48 object-cover"
              />
            ) : (
              <div className="h-48 bg-gradient-to-br from-indigo-400 to-amber-500 flex items-center justify-center">
                <span className="text-6xl">🎲</span>
              </div>
            )}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{game.name}</h3>
                {game.featured && (
                  <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-semibold">
                    แนะนำ
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-700 mb-3 line-clamp-2">{game.description}</p>
              <div className="flex flex-wrap gap-2 text-xs text-gray-900">
                <span className="bg-gray-100 px-2 py-1 rounded">{game.category}</span>
                <span className="bg-gray-100 px-2 py-1 rounded">
                  {game.minPlayers}-{game.maxPlayers} คน
                </span>
                <span className="bg-gray-100 px-2 py-1 rounded">{game.duration} นาที</span>
                {game.difficulty && (
                  <span className="bg-gray-100 px-2 py-1 rounded">
                    {'⭐'.repeat(game.difficulty)}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredGames.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">ไม่พบเกมที่ค้นหา</p>
        </div>
      )}
    </div>
  );
}
