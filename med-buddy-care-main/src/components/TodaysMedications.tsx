import { Medication } from "@/types/medication";
import { MedicationCard } from "./MedicationCard";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { CalendarCheck } from "lucide-react";

interface TodaysMedicationsProps {
  medications: Medication[];
  onMarkTaken: (id: string) => void;
}

export function TodaysMedications({ medications, onMarkTaken }: TodaysMedicationsProps) {
  const takenCount = medications.filter((m) => m.taken).length;
  const totalCount = medications.length;
  const progress = totalCount > 0 ? (takenCount / totalCount) * 100 : 0;

  const sortedMedications = [...medications].sort((a, b) => {
    if (a.taken !== b.taken) return a.taken ? 1 : -1;
    return a.time.localeCompare(b.time);
  });

  return (
    <section className="space-y-6">
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <CalendarCheck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-title">Today's Progress</CardTitle>
                <p className="text-body text-muted-foreground">
                  {takenCount} of {totalCount} medications taken
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-display font-bold text-primary">{Math.round(progress)}%</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="h-3" />
          {progress === 100 && (
            <p className="mt-3 text-center text-body-lg font-medium text-success animate-fade-in">
              🎉 Great job! All medications taken for today!
            </p>
          )}
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-4 text-title font-semibold text-foreground">Scheduled Medications</h2>
        <div className="space-y-3">
          {sortedMedications.map((medication, index) => (
            <MedicationCard
              key={medication.id}
              medication={medication}
              onMarkTaken={onMarkTaken}
              animationDelay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
