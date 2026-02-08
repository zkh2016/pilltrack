
import React from 'react';
import { Clock, Check, Bell, BellRing, Info } from 'lucide-react';
import { Medication } from '../types';

interface MedicationCardProps {
  medication: Medication;
  isTaken: boolean;
  onLog: (status: 'taken' | 'skipped') => void;
  onEdit: () => void;
}

const MedicationCard: React.FC<MedicationCardProps> = ({ medication, isTaken, onLog, onEdit }) => {
  // Helper to calculate reminder times
  const getReminderTimes = () => {
    const [hours, minutes] = medication.time.split(':').map(Number);
    
    const preDate = new Date();
    preDate.setHours(hours, minutes - medication.preReminder, 0);
    const preTime = preDate.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false });

    const postDate = new Date();
    postDate.setHours(hours, minutes + medication.postReminder, 0);
    const postTime = postDate.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false });

    return { preTime, postTime };
  };

  const { preTime, postTime } = getReminderTimes();

  return (
    <div className={`bg-white rounded-3xl p-5 shadow-sm border transition-all duration-300 ${isTaken ? 'border-green-100 bg-green-50/20' : 'border-gray-100'}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex space-x-4">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${isTaken ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
            <Clock size={24} />
          </div>
          <div>
            <h4 className={`text-lg font-bold transition-all ${isTaken ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
              {medication.name}
            </h4>
            <p className="text-sm text-gray-500">{medication.dosage}</p>
          </div>
        </div>
        <button onClick={onEdit} className="text-gray-400 p-1 hover:text-gray-600">
          <Info size={18} />
        </button>
      </div>

      {/* Timeline with Pre and Post reminders */}
      <div className="flex items-center justify-between bg-gray-50/50 rounded-2xl p-3 mb-4">
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">早提醒</span>
          <div className="flex items-center text-xs font-semibold text-gray-600">
             <Bell size={12} className="mr-1" /> {preTime}
          </div>
        </div>
        
        <div className="h-px bg-gray-200 flex-grow mx-4 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-500 shadow-sm" />
        </div>

        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold text-blue-500 mb-1">服药</span>
          <span className="text-sm font-bold text-gray-900">{medication.time}</span>
        </div>

        <div className="h-px bg-gray-200 flex-grow mx-4" />

        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">晚提醒</span>
          <div className="flex items-center text-xs font-semibold text-gray-600">
             <BellRing size={12} className="mr-1" /> {postTime}
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        {!isTaken ? (
          <>
            <button 
              onClick={() => onLog('taken')}
              className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-2xl flex items-center justify-center space-x-2 active:scale-95 transition-transform"
            >
              <Check size={20} />
              <span>立即打卡</span>
            </button>
            <button 
              onClick={() => onLog('skipped')}
              className="px-4 border border-gray-200 text-gray-400 rounded-2xl flex items-center justify-center hover:bg-gray-50"
            >
              跳过
            </button>
          </>
        ) : (
          <div className="w-full flex items-center justify-center space-x-2 text-green-600 font-bold py-2 bg-green-50 rounded-2xl">
            <Check size={20} />
            <span>今日已完成</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicationCard;
