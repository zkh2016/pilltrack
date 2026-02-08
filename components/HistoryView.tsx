
import React from 'react';
import { Medication, MedicationLog } from '../types';
import { Calendar, Check, XCircle } from 'lucide-react';

interface HistoryViewProps {
  medications: Medication[];
  logs: MedicationLog[];
}

const HistoryView: React.FC<HistoryViewProps> = ({ medications, logs }) => {
  // Group logs by date
  const groupedLogs = logs.reduce((acc, log) => {
    if (!acc[log.dateStr]) acc[log.dateStr] = [];
    acc[log.dateStr].push(log);
    return acc;
  }, {} as Record<string, MedicationLog[]>);

  const sortedDates = Object.keys(groupedLogs).sort((a, b) => b.localeCompare(a));

  return (
    <div className="space-y-6">
      {sortedDates.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
          <Calendar className="mx-auto text-gray-200 mb-4" size={60} />
          <p className="text-gray-500">暂无历史记录</p>
        </div>
      ) : (
        sortedDates.map(date => (
          <div key={date} className="space-y-3">
            <h3 className="text-sm font-bold text-gray-500 ml-4 sticky top-24 bg-gray-50/90 py-1 inline-block px-3 rounded-full shadow-sm">
              {date === new Date().toISOString().split('T')[0] ? '今天' : date}
            </h3>
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-50">
              {groupedLogs[date]
                .sort((a, b) => b.timestamp - a.timestamp)
                .map((log) => {
                  const med = medications.find(m => m.id === log.medicationId);
                  return (
                    <div key={log.id} className="flex items-center justify-between px-6 py-4 border-b border-gray-50 last:border-0">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-xl ${log.status === 'taken' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                          {log.status === 'taken' ? <Check size={20} /> : <XCircle size={20} />}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{med?.name || '已删除药物'}</p>
                          <p className="text-xs text-gray-400">
                            {new Date(log.timestamp).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })} • {log.status === 'taken' ? '已服用' : '已跳过'}
                          </p>
                        </div>
                      </div>
                      <div className="text-xs font-medium text-gray-400">
                        {med?.dosage}
                      </div>
                    </div>
                  );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default HistoryView;
