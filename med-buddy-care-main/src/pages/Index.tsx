import { useState } from "react";
import { Header } from "@/components/Header";
import { Navigation } from "@/components/Navigation";
import { TodaysMedications } from "@/components/TodaysMedications";
import { InteractionChecker } from "@/components/InteractionChecker";
import { EmergencyQRCard } from "@/components/EmergencyQRCard";
import { QuickActions } from "@/components/QuickActions";
import { mockMedications, mockUserProfile } from "@/data/mockData";
import { Medication } from "@/types/medication";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [medications, setMedications] = useState<Medication[]>(mockMedications);

  const handleMarkTaken = (id: string) => {
    setMedications((prev) =>
      prev.map((med) =>
        med.id === id
          ? { ...med, taken: true, takenAt: new Date().toISOString() }
          : med
      )
    );
    
    const medication = medications.find((m) => m.id === id);
    if (medication) {
      toast({
        title: "Medication Taken ✓",
        description: `${medication.name} ${medication.dosage} marked as taken.`,
      });
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className="space-y-6">
            <TodaysMedications
              medications={medications}
              onMarkTaken={handleMarkTaken}
            />
            <QuickActions />
          </div>
        );
      case "medications":
        return (
          <TodaysMedications
            medications={medications}
            onMarkTaken={handleMarkTaken}
          />
        );
      case "checker":
        return <InteractionChecker />;
      case "emergency":
        return <EmergencyQRCard profile={mockUserProfile} />;
      case "profile":
        return (
          <div className="space-y-6">
            <EmergencyQRCard profile={mockUserProfile} />
            <QuickActions />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header userName={mockUserProfile.name} />
      <main className="container py-6">
        {renderContent()}
      </main>
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;
