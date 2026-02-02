'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import type { Table } from '@/types';

interface ReservationFormProps {
  table: Table;
  selectedDate: Date;
  reservedSlots?: string[];
  onClose: () => void;
  onSubmit: (data: {
    customerName: string;
    customerContact: string;
    peopleCount: number;
    startTime: string;
    endTime: string;
  }) => Promise<void>;
}

export default function ReservationForm({ table, selectedDate, onClose, onSubmit }: ReservationFormProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerContact: '',
    peopleCount: 2,
    startTime: '10:00',
    endTime: '12:00',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!formData.customerName.trim()) {
      setError('กรุณากรอกชื่อ');
      setLoading(false);
      return;
    }
    if (!formData.customerContact.trim()) {
      setError('กรุณากรอกเบอร์โทรศัพท์หรืออีเมล');
      setLoading(false);
      return;
    }
    if (!formData.startTime || !formData.endTime) {
      setError('กรุณาเลือกเวลา');
      setLoading(false);
      return;
    }

    // Validate time range
    const start = new Date(`${selectedDate.toISOString().split('T')[0]}T${formData.startTime}`);
    const end = new Date(`${selectedDate.toISOString().split('T')[0]}T${formData.endTime}`);

    if (end <= start) {
      setError('เวลาสิ้นสุดต้องมากกว่าเวลาเริ่มต้น');
      setLoading(false);
      return;
    }

    if (formData.peopleCount < 1 || formData.peopleCount > table.capacity) {
      setError(`จำนวนคนต้องอยู่ระหว่าง 1 - ${table.capacity} คน`);
      setLoading(false);
      return;
    }

    try {
      await onSubmit(formData);
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch (err: any) {
      setError(err.message || 'เกิดข้อผิดพลาด กรุณาลองใหม่');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">✅</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">จองสำเร็จ!</h3>
          <p className="text-gray-700 mb-4">
            ขอบคุณที่จองโต๊ะ {table.name}
            <br />
            วันที่ {selectedDate.toLocaleDateString('th-TH')}
            <br />
            เวลา {formData.startTime} - {formData.endTime} น.
          </p>
          <p className="text-sm text-gray-600">หน้าต่างจะปิดอัตโนมัติ...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">จองโต๊ะ {table.name}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-700"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="mb-6 p-4 bg-orange-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>วันที่:</strong> {selectedDate.toLocaleDateString('th-TH', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
            <p className="text-sm text-gray-700">
              <strong>โต๊ะ:</strong> {table.name} (สูงสุด {table.capacity} คน)
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ชื่อผู้จอง *
              </label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500"
                placeholder="กรอกชื่อของคุณ"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                เบอร์โทรศัพท์ / อีเมล *
              </label>
              <input
                type="text"
                value={formData.customerContact}
                onChange={(e) => setFormData({ ...formData, customerContact: e.target.value })}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500"
                placeholder="เบอร์โทรศัพท์หรืออีเมล"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                จำนวนคน (1-{table.capacity}) *
              </label>
              <input
                type="number"
                min="1"
                max={table.capacity}
                value={formData.peopleCount}
                onChange={(e) => setFormData({ ...formData, peopleCount: parseInt(e.target.value) || 1 })}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  เวลาเริ่ม *
                </label>
                <input
                  type="time"
                  required
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500"
                  min="10:00"
                  max="22:00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  เวลาสิ้นสุด *
                </label>
                <input
                  type="time"
                  required
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500"
                  min="10:00"
                  max="22:00"
                />
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2 bg-orange-600 text-gray-600 rounded-md hover:bg-orange-700 disabled:opacity-50"
              >
                {loading ? 'กำลังจอง...' : 'ยืนยันการจอง'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
