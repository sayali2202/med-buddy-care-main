import { Medication, UserProfile, InteractionCheck } from "@/types/medication";

export const mockMedications: Medication[] = [
  {
    id: "1",
    name: "Metformin",
    dosage: "500mg",
    time: "08:00",
    instructions: "Take with breakfast",
    taken: false,
  },
  {
    id: "2",
    name: "Lisinopril",
    dosage: "10mg",
    time: "08:00",
    instructions: "Take on empty stomach",
    taken: false,
  },
  {
    id: "3",
    name: "Vitamin D",
    dosage: "1000 IU",
    time: "12:00",
    instructions: "Take with lunch",
    taken: false,
  },
  {
    id: "4",
    name: "Atorvastatin",
    dosage: "20mg",
    time: "21:00",
    instructions: "Take before bed",
    taken: false,
  },
];

export const mockUserProfile: UserProfile = {
  id: "user-1",
  name: "John Smith",
  age: 68,
  bloodType: "A+",
  allergies: ["Penicillin", "Sulfa drugs"],
  conditions: ["Type 2 Diabetes", "Hypertension", "High Cholesterol"],
  emergencyContact: {
    name: "Mary Smith",
    phone: "+1 (555) 123-4567",
    relationship: "Spouse",
  },
  medications: mockMedications,
};

export const mockInteractions: InteractionCheck[] = [
  {
    drug1: "Warfarin",
    drug2: "Aspirin",
    severity: "high",
    description: "Increased risk of bleeding when taken together. Consult your doctor before combining these medications.",
  },
  {
    drug1: "Lisinopril",
    drug2: "Potassium supplements",
    severity: "moderate",
    description: "May increase potassium levels in blood. Regular monitoring recommended.",
  },
  {
    drug1: "Metformin",
    drug2: "Vitamin B12",
    severity: "low",
    description: "Long-term use may reduce B12 absorption. Consider supplementation.",
  },
];
