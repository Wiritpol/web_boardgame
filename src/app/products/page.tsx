'use client';

import { useState } from 'react';
import type { Product, ProductCategory } from '@/types';
import { useData } from '@/lib/data-context';

const categories: ProductCategory[] = ['Board Game', 'Accessory', 'Dice', 'Card Sleeves', 'Other'];

export default function ProductsPage() {
  const { products } = useData();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');

  const filteredProducts = products.filter((product) => {
    if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">สินค้าในร้าน</h1>
        <p className="text-lg text-gray-700">สินค้าที่ร้านเราจำหน่าย</p>
      </div>

      {/* Filter */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">หมวดหมู่</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as ProductCategory | 'All')}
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

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="h-48 relative">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                  <span className="text-6xl">🎁</span>
                </div>
              )}
              {!product.isInStock && (
                <div className="absolute top-2 right-2 bg-red-500 text-gray-600 text-xs px-2 py-1 rounded font-semibold">
                  หมด
                </div>
              )}
              {product.featured && (
                <div className="absolute top-2 left-2 bg-yellow-500 text-gray-600 text-xs px-2 py-1 rounded font-semibold">
                  แนะนำ
                </div>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
              </div>
              <p className="text-sm text-gray-700 mb-3 line-clamp-2">{product.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-orange-600">
                  ฿{product.price.toLocaleString()}
                </span>
                <span className={`text-xs px-2 py-1 rounded ${product.isInStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {product.isInStock ? 'มีสินค้า' : 'หมด'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">ไม่พบสินค้าที่ค้นหา</p>
        </div>
      )}

      <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
        <p className="text-gray-900 font-medium mb-2">
          📞 สนใจสินค้า ติดต่อร้านได้ที่ 02-123-4567
        </p>
        <p className="text-sm text-gray-700">
          หรือมาที่ร้านเพื่อดูสินค้าจริงและสั่งซื้อได้เลย
        </p>
      </div>
    </div>
  );
}
