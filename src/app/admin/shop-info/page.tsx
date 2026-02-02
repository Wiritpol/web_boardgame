'use client';

import { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/admin-layout';
import { useData } from '@/lib/data-context';
import type { OpeningHour, ShopInfo } from '@/types';

export default function AdminShopInfoPage() {
  const { shopInfo, updateShopInfo } = useData();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [localShopInfo, setLocalShopInfo] = useState<ShopInfo | null>(null);

  useEffect(() => {
    if (shopInfo) {
      // Ensure heroContent exists with default values
      const shopInfoWithHero: ShopInfo = {
        ...shopInfo,
        heroContent: shopInfo.heroContent || {
          title: 'Board Game Cafe',
          subtitle: 'จองโต๊ะออนไลน์ง่ายๆ ตลอด 24 ชั่วโมง',
          description: 'บรรยากาศดี มีบอร์ดเกมให้เลือกเล่นมากกว่า 100 เกม\nพร้อมเครื่องดื่มและขนมอร่อย',
          primaryButtonText: 'จองโต๊ะเลย',
          secondaryButtonText: 'เกี่ยวกับเรา',
        },
      };
      setLocalShopInfo(shopInfoWithHero);
      console.log('Shop info loaded:', shopInfoWithHero);
    }
  }, [shopInfo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!localShopInfo) {
        throw new Error('ไม่พบข้อมูลร้าน');
      }

      // Ensure heroContent is included
      const dataToSubmit = {
        ...localShopInfo,
        heroContent: localShopInfo.heroContent || {
          title: 'Board Game Cafe',
          subtitle: 'จองโต๊ะออนไลน์ง่ายๆ ตลอด 24 ชั่วโมง',
          description: 'บรรยากาศดี มีบอร์ดเกมให้เลือกเล่นมากกว่า 100 เกม\nพร้อมเครื่องดื่มและขนมอร่อย',
          primaryButtonText: 'จองโต๊ะเลย',
          secondaryButtonText: 'เกี่ยวกับเรา',
        },
      };

      console.log('Submitting shop info:', dataToSubmit);
      await updateShopInfo(dataToSubmit);
      setMessage('บันทึกข้อมูลเรียบร้อย!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      alert('เกิดข้อผิดพลาด กรุณาลองใหม่');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: keyof ShopInfo, value: any) => {
    if (!localShopInfo) return;
    setLocalShopInfo({ ...localShopInfo, [field]: value });
  };

  const updateHeroField = (field: string, value: string) => {
    if (!localShopInfo) return;
    const currentHero = localShopInfo.heroContent || {
      title: '',
      subtitle: '',
      description: '',
      primaryButtonText: '',
      secondaryButtonText: '',
    };
    setLocalShopInfo({
      ...localShopInfo,
      heroContent: {
        ...currentHero,
        [field]: value,
      },
    });
  };

  const addOpeningHour = () => {
    if (!localShopInfo) return;
    setLocalShopInfo({
      ...localShopInfo,
      openingHours: [...localShopInfo.openingHours, { weekday: '', hours: '' }],
    });
  };

  const removeOpeningHour = (index: number) => {
    if (!localShopInfo) return;
    setLocalShopInfo({
      ...localShopInfo,
      openingHours: localShopInfo.openingHours.filter((_, i) => i !== index),
    });
  };

  const updateOpeningHour = (index: number, field: keyof OpeningHour, value: string) => {
    if (!localShopInfo) return;
    const newHours = [...localShopInfo.openingHours];
    newHours[index][field] = value;
    setLocalShopInfo({ ...localShopInfo, openingHours: newHours });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">ข้อมูลร้าน</h2>
          <p className="text-gray-600">แก้ไขข้อมูลร้านบอร์ดเกมของคุณ</p>
        </div>

        {!localShopInfo ? (
          <div className="text-center py-12">
            <p className="text-gray-500">กำลังโหลดข้อมูล...</p>
          </div>
        ) : (
          <>
            {message && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                {message}
              </div>
            )}


            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">ข้อมูลทั่วไป</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      ชื่อร้าน
                    </label>
                    <input
                      type="text"
                      value={localShopInfo?.name || ''}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      คำอธิบายร้าน
                    </label>
                    <textarea
                      rows={4}
                      value={localShopInfo?.description || ''}
                      onChange={(e) => updateField('description', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg shadow-sm p-6 border-2 border-orange-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">🎨</span>
                  ปรับแต่งหน้าแรก (Hero Section)
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      หัวข้อหลัก (Title)
                    </label>
                    <input
                      type="text"
                      value={localShopInfo?.heroContent?.title || ''}
                      onChange={(e) => updateHeroField('title', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                      placeholder="เช่น Board Game Cafe"
                    />
                    <p className="text-xs text-gray-500 mt-1">แสดงที่ด้านบนสุดของหน้าแรก</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      หัวข้อรอง (Subtitle)
                    </label>
                    <input
                      type="text"
                      value={localShopInfo?.heroContent?.subtitle || ''}
                      onChange={(e) => updateHeroField('subtitle', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                      placeholder="เช่น จองโต๊ะออนไลน์ง่ายๆ ตลอด 24 ชั่วโมง"
                    />
                    <p className="text-xs text-gray-500 mt-1">แสดงใต้หัวข้อหลัก</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      รายละเอียด (Description)
                    </label>
                    <textarea
                      rows={3}
                      value={localShopInfo?.heroContent?.description || ''}
                      onChange={(e) => updateHeroField('description', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                      placeholder="เช่น บรรยากาศดี มีบอร์ดเกมให้เลือกเล่นมากกว่า 100 เกม"
                    />
                    <p className="text-xs text-gray-500 mt-1">รองรับการขึ้นบรรทัดใหม่ด้วย Enter</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        ข้อความปุ่มหลัก
                      </label>
                      <input
                        type="text"
                        value={localShopInfo?.heroContent?.primaryButtonText || ''}
                        onChange={(e) => updateHeroField('primaryButtonText', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                        placeholder="เช่น จองโต๊ะเลย"
                      />
                      <p className="text-xs text-gray-500 mt-1">ปุ่มสีขาวด้านซ้าย</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        ข้อความปุ่มรอง
                      </label>
                      <input
                        type="text"
                        value={localShopInfo?.heroContent?.secondaryButtonText || ''}
                        onChange={(e) => updateHeroField('secondaryButtonText', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                        placeholder="เช่น เกี่ยวกับเรา"
                      />
                      <p className="text-xs text-gray-500 mt-1">ปุ่มโปร่งใสด้านขวา</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">ข้อมูลติดต่อ</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      ที่อยู่
                    </label>
                    <textarea
                      rows={3}
                      value={localShopInfo?.address || ''}
                      onChange={(e) => updateField('address', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      เบอร์โทรศัพท์
                    </label>
                    <input
                      type="text"
                      value={localShopInfo?.phone || ''}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      อีเมล
                    </label>
                    <input
                      type="email"
                      value={localShopInfo?.email || ''}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Facebook URL
                    </label>
                    <input
                      type="url"
                      value={localShopInfo?.facebookUrl || ''}
                      onChange={(e) => updateField('facebookUrl', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      LINE URL
                    </label>
                    <input
                      type="url"
                      value={localShopInfo?.lineUrl || ''}
                      onChange={(e) => updateField('lineUrl', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Google Maps Embed URL
                    </label>
                    <input
                      type="url"
                      value={localShopInfo?.googleMapsUrl || ''}
                      onChange={(e) => updateField('googleMapsUrl', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                      placeholder="https://www.google.com/maps/embed?pb=..."
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      วิธีการ: 1) เปิด Google Maps เลือกตำแหน่งร้าน 2) คลิกปุ่ม "แชร์" → "ฝังแผนที่"
                      3) คัดลอก URL จาก &lt;iframe src="..."&gt;
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">เวลาเปิด-ปิด</h3>
                  <button
                    type="button"
                    onClick={addOpeningHour}
                    className="text-orange-600 hover:text-orange-700 text-sm font-medium"
                  >
                    + เพิ่ม
                  </button>
                </div>
                <div className="space-y-3">
                  {localShopInfo?.openingHours?.map((hour, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <input
                        type="text"
                        value={hour.weekday}
                        onChange={(e) => updateOpeningHour(index, 'weekday', e.target.value)}
                        placeholder="เช่น จันทร์ - ศุกร์"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500"
                      />
                      <input
                        type="text"
                        value={hour.hours}
                        onChange={(e) => updateOpeningHour(index, 'hours', e.target.value)}
                        placeholder="เช่น 10:00 - 22:00"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500"
                      />
                      <button
                        type="button"
                        onClick={() => removeOpeningHour(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        ลบ
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-orange-600 text-gray-600 px-8 py-3 rounded-lg hover:bg-orange-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
