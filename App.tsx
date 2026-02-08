
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Plus, 
  Calendar, 
  Clock, 
  Settings, 
  CheckCircle2, 
  X, 
  Bell, 
  ChevronRight,
  ClipboardList,
  AlertCircle
} from 'lucide-react';
import { Medication, MedicationLog, ViewType } from './types';
import AddMedicationModal from './components/AddMedicationModal';
import MedicationCard from './components/MedicationCard';
import HistoryView from './components/HistoryView';

const STORAGE_KEY_MEDS = 'pilltrack_medications';
const STORAGE_KEY_LOGS = 'pilltrack_logs';

const App: React.FC = () => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [logs, setLogs] = useState<MedicationLog[]>([]);
  const [activeView, setActiveView] = useState<ViewType>('today');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Medication | null>(null);

  // Load data
  useEffect(() => {
    const savedMeds = localStorage.getItem(STORAGE_KEY_MEDS);
    const savedLogs = localStorage.getItem(STORAGE_KEY_LOGS);
    if (savedMeds) setMedications(JSON.parse(savedMeds));
    if (savedLogs) setLogs(JSON.parse(savedLogs));
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_MEDS, JSON.stringify(medications));
  }, [medications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(logs));
  }, [logs]);

  const addMedication = (med: Medication) => {
    setMedications(prev => [...prev, med]);
    setIsAddModalOpen(false);
  };

  const updateMedication = (updatedMed: Medication) => {
    setMedications(prev => prev.map(m => m.id === updatedMed.id ? updatedMed : m));
    setEditingMed(null);
  };

  const deleteMedication = (id: string) => {
    setMedications(prev => prev.filter(m => m.id !== id));
  };

  const logMedication = (medicationId: string, status: 'taken' | 'skipped') => {
    const today = new Date().toISOString().split('T')[0];
    const newLog: MedicationLog = {
      id: Math.random().toString(36).substr(2, 9),
      medicationId,
      timestamp: Date.now(),
      status,
      dateStr: today
    };
    setLogs(prev => [...prev, newLog]);
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysLogs = useMemo(() => logs.filter(l => l.dateStr === todayStr), [logs, todayStr]);

  const progress = useMemo(() => {
    if (medications.length === 0) return 0;
    const takenCount = todaysLogs.filter(l => l.status === 'taken').length;
    return Math.round((takenCount / medications.length) * 100);
  }, [medications, todaysLogs]);

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 ios-blur border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-end max-w-2xl mx-auto">
          <div>
            <h2 className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1">
              {new Date().toLocaleDateString('zh-CN', { weekday: 'long', month: 'long', day: 'numeric' })}
            </h2>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
              {activeView === 'today' ? '今日药物' : activeView === 'history' ? '打卡记录' : '设置'}
            </h1>
          </div>
          {activeView === 'today' && (
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition-all active:scale-95"
            >
              <Plus size={24} />
            </button>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 mt-6">
        {activeView === 'today' && (
          <div className="space-y-6">
            {/* Progress Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 overflow-hidden relative">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-gray-500 text-sm font-medium">今日进度</p>
                  <p className="text-2xl font-bold text-gray-900">{progress}%</p>
                </div>
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                  <CheckCircle2 size={24} />
                </div>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full transition-all duration-700 ease-out" 
                  style={{ width: `${progress}%` }} 
                />
              </div>
              <p className="mt-3 text-xs text-gray-400">
                {todaysLogs.filter(l => l.status === 'taken').length} / {medications.length} 份药物已服用
              </p>
            </div>

            {/* Daily Schedule */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 ml-2">时间表</h3>
              {medications.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-300">
                  <Bell className="mx-auto text-gray-300 mb-4" size={48} />
                  <p className="text-gray-500">还未添加任何药物</p>
                  <button 
                    onClick={() => setIsAddModalOpen(true)}
                    className="mt-4 text-blue-600 font-medium hover:underline"
                  >
                    立即添加
                  </button>
                </div>
              ) : (
                medications
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map(med => (
                    <MedicationCard 
                      key={med.id} 
                      medication={med} 
                      isTaken={todaysLogs.some(l => l.medicationId === med.id && l.status === 'taken')}
                      onLog={(status) => logMedication(med.id, status)}
                      onEdit={() => setEditingMed(med)}
                    />
                  ))
              )}
            </div>
          </div>
        )}

        {activeView === 'history' && (
          <HistoryView medications={medications} logs={logs} />
        )}

        {activeView === 'settings' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <span className="font-semibold text-gray-900">管理药物清单</span>
                <span className="text-xs text-gray-400">{medications.length} 个项目</span>
              </div>
              {medications.map(med => (
                <div key={med.id} className="px-6 py-4 flex items-center justify-between border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                      {med.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{med.name}</p>
                      <p className="text-xs text-gray-400">{med.time} • {med.dosage}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => deleteMedication(med.id)}
                    className="text-red-500 p-2 hover:bg-red-50 rounded-lg"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
              <AlertCircle className="mx-auto text-yellow-500 mb-2" size={24} />
              <p className="text-sm text-gray-600">本应用仅供提醒使用，具体用药请遵医嘱。</p>
            </div>
          </div>
        )}
      </main>

      {/* Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 ios-blur border-t border-gray-200 safe-area-bottom">
        <div className="max-w-2xl mx-auto flex justify-around items-center h-16">
          <button 
            onClick={() => setActiveView('today')}
            className={`flex flex-col items-center space-y-1 transition-colors ${activeView === 'today' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <Clock size={24} />
            <span className="text-[10px] font-medium tracking-wide">今日</span>
          </button>
          <button 
            onClick={() => setActiveView('history')}
            className={`flex flex-col items-center space-y-1 transition-colors ${activeView === 'history' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <ClipboardList size={24} />
            <span className="text-[10px] font-medium tracking-wide">历史</span>
          </button>
          <button 
            onClick={() => setActiveView('settings')}
            className={`flex flex-col items-center space-y-1 transition-colors ${activeView === 'settings' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <Settings size={24} />
            <span className="text-[10px] font-medium tracking-wide">设置</span>
          </button>
        </div>
      </nav>

      {/* Modals */}
      {isAddModalOpen && (
        <AddMedicationModal 
          onClose={() => setIsAddModalOpen(false)} 
          onSave={addMedication} 
        />
      )}
      {editingMed && (
        <AddMedicationModal 
          onClose={() => setEditingMed(null)} 
          onSave={updateMedication} 
          initialData={editingMed}
        />
      )}
    </div>
  );
};

export default App;
