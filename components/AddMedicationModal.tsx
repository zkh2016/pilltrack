
import React, { useState } from 'react';
import { X, Clock, Pill, Timer, Info } from 'lucide-react';
import { Medication } from '../types';

interface AddMedicationModalProps {
  onClose: () => void;
  onSave: (med: Medication) => void;
  initialData?: Medication;
}

const AddMedicationModal: React.FC<AddMedicationModalProps> = ({ onClose, onSave, initialData }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [dosage, setDosage] = useState(initialData?.dosage || '');
  const [time, setTime] = useState(initialData?.time || '08:00');
  const [preReminder, setPreReminder] = useState(initialData?.preReminder || 15);
  const [postReminder, setPostReminder] = useState(initialData?.postReminder || 30);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const med: Medication = {
      id: initialData?.id || Math.random().toString(36).substr(2, 9),
      name,
      dosage,
      time,
      preReminder,
      postReminder,
      createdAt: initialData?.createdAt || Date.now(),
      active: true
    };
    onSave(med);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 py-6 bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">{initialData ? '修改药物' : '添加新药物'}</h2>
          <button onClick={onClose} className="p-2 bg-gray-100 rounded-full text-gray-500 hover:text-gray-900">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center">
              <Pill size={16} className="mr-2 text-blue-500" /> 药物名称
            </label>
            <input 
              type="text" 
              required
              placeholder="例如：阿司匹林"
              className="w-full bg-gray-50 border-none rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all text-gray-900"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center">
              <Info size={16} className="mr-2 text-blue-500" /> 剂量 / 说明
            </label>
            <input 
              type="text" 
              placeholder="例如：1片 / 饭后服用"
              className="w-full bg-gray-50 border-none rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all text-gray-900"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center">
                <Clock size={16} className="mr-2 text-blue-500" /> 用药时间
              </label>
              <input 
                type="time" 
                required
                className="w-full bg-gray-50 border-none rounded-2xl px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all text-gray-900"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center">
                    <Timer size={16} className="mr-2 text-blue-500" /> 提醒间隔
                </label>
                <div className="flex space-x-2 bg-gray-50 rounded-2xl px-4 py-3 items-center">
                    <span className="text-xs text-gray-400">分</span>
                </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-2xl p-4 space-y-4">
            <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest">智能提醒设置</h4>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">用药前提醒</label>
                <span className="text-sm font-bold text-blue-600">{preReminder} 分钟</span>
              </div>
              <input 
                type="range" min="0" max="60" step="5"
                className="w-full accent-blue-600 h-1.5 bg-blue-100 rounded-lg appearance-none cursor-pointer"
                value={preReminder}
                onChange={(e) => setPreReminder(parseInt(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">用药后核对</label>
                <span className="text-sm font-bold text-blue-600">{postReminder} 分钟</span>
              </div>
              <input 
                type="range" min="0" max="120" step="5"
                className="w-full accent-blue-600 h-1.5 bg-blue-100 rounded-lg appearance-none cursor-pointer"
                value={postReminder}
                onChange={(e) => setPostReminder(parseInt(e.target.value))}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-3xl shadow-lg hover:bg-blue-700 transition-all active:scale-95"
          >
            {initialData ? '保存修改' : '立即创建'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMedicationModal;
