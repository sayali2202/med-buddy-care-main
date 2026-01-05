export interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string;
  instructions?: string;
  taken: boolean;
  takenAt?: string;
}

export interface MedicationSchedule {
  morning: Medication[];
  afternoon: Medication[];
  evening: Medication[];
  night: Medication[];
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bloodType?: string;
  allergies: string[];
  conditions: string[];
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  medications: Medication[];
}

export interface InteractionCheck {
  drug1: string;
  drug2: string;
  severity: 'low' | 'moderate' | 'high';
  description: string;
}
