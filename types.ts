
export interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string; // HH:mm format
  preReminder: number; // minutes before
  postReminder: number; // minutes after
  createdAt: number;
  active: boolean;
}

export interface MedicationLog {
  id: string;
  medicationId: string;
  timestamp: number;
  status: 'taken' | 'skipped';
  dateStr: string; // YYYY-MM-DD
}

export type ViewType = 'today' | 'history' | 'settings';
