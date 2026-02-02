'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import AdminLayout from '@/components/admin/admin-layout';
import { useData } from '@/lib/data-context';
import type { Announcement } from '@/types';

export default function AdminAnnouncementsPage() {
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement } = useData();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    imageUrl: '',
    type: 'general' as Announcement['type'],
    priority: 1,
    isActive: true,
    publishDate: new Date().toISOString().split('T')[0],
  });

  const handleAdd = () => {
    setEditingId(null);
    setFormData({
      title: '',
      content: '',
      imageUrl: '',
      type: 'general',
      priority: 1,
      isActive: true,
      publishDate: new Date().toISOString().split('T')[0],
    });
    setShowForm(true);
  };

  const handleEdit = (announcement: Announcement) => {
    setEditingId(announcement.id);
    setFormData({
      title: announcement.title,
      content: announcement.content,
      imageUrl: announcement.imageUrl || '',
      type: announcement.type,
      priority: announcement.priority,
      isActive: announcement.isActive,
      publishDate: announcement.publishDate.toISOString().split('T')[0],
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('ยืนยันที่จะลบประกาศนี้?')) {
      try {
        await deleteAnnouncement(id);
      } catch (error) {
        alert('เกิดข้อผิดพลาดในการลบประกาศ');
        console.error(error);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const dataToSubmit = {
        ...formData,
        publishDate: new Date(formData.publishDate),
      };

      if (editingId) {
        await updateAnnouncement(editingId, dataToSubmit);
      } else {
        await addAnnouncement(dataToSubmit);
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({
        title: '',
        content: '',
        imageUrl: '',
        type: 'general',
        priority: 1,
        isActive: true,
        publishDate: new Date().toISOString().split('T')[0],
      });
    } catch (error) {
      alert('เกิดข้อผิดพลาด กรุณาลองใหม่');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const typeLabels: Record<Announcement['type'], string> = {
    promotion: 'โปรโมชั่น',
    event: 'กิจกรรม',
    closure: 'ปิดร้าน',
    general: 'ข่าวสาร',
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">จัดการประกาศ</h2>
            <p className="text-gray-600">สร้างและแก้ไขประกาศ โปรโมชั่น และกิจกรรม</p>
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center space-x-2 bg-orange-600 text-gray-600 px-4 py-2 rounded-lg hover:bg-orange-700"
          >
            <Plus className="h-5 w-5" />
            <span>สร้างประกาศ</span>
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {editingId ? 'แก้ไขประกาศ' : 'สร้างประกาศใหม่'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  หัวข้อ
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  เนื้อหา
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                  placeholder="รองรับการขึ้นบรรทัดใหม่ด้วย Enter"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL รูปภาพ (ไม่ระบุก็ได้)
                </label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                />
                <p className="text-xs text-gray-500 mt-1">ถ้าไม่ระบุจะแสดง emoji แทน</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ประเภท
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as Announcement['type'] })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900"
                  >
                    <option value="general">ข่าวสาร</option>
                    <option value="promotion">โปรโมชั่น</option>
                    <option value="event">กิจกรรม</option>
                    <option value="closure">ปิดร้าน</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    วันที่เผยแพร่
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.publishDate}
                    onChange={(e) => setFormData({ ...formData, publishDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ลำดับความสำคัญ (1 = สำคัญที่สุด)
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500"
                />
              </div>
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="w-4 h-4 text-orange-600 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">แสดงประกาศนี้</span>
                </label>
              </div>
              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-orange-600 text-gray-600 px-6 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'กำลังบันทึก...' : (editingId ? 'บันทึก' : 'สร้าง')}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  disabled={loading}
                  className="px-6 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ยกเลิก
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  หัวข้อ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ประเภท
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  วันที่เผยแพร่
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  สถานะ
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  จัดการ
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {announcements.map((announcement) => (
                <tr key={announcement.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      {announcement.imageUrl && (
                        <img
                          src={announcement.imageUrl}
                          alt={announcement.title}
                          className="h-12 w-12 object-cover rounded-lg mr-3"
                        />
                      )}
                      <div className="text-sm font-medium text-gray-900">{announcement.title}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-medium rounded bg-gray-200 text-gray-900 font-semibold">
                      {typeLabels[announcement.type]}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {announcement.publishDate.toLocaleDateString('th-TH')}
                  </td>
                  <td className="px-6 py-4">
                    {announcement.isActive ? (
                      <span className="px-2 py-1 text-xs font-semibold rounded bg-green-100 text-green-800">
                        แสดง
                      </span>
                    ) : (
                      <span className="px-2 py-1 text-xs font-semibold rounded bg-gray-200 text-gray-900 font-semibold">
                        ซ่อน
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleEdit(announcement)}
                      className="text-orange-600 hover:text-orange-900 mr-3"
                    >
                      <Pencil className="h-4 w-4 inline" />
                    </button>
                    <button
                      onClick={() => handleDelete(announcement.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
