import { Check, Clock, Pill } from "lucide-react";
import { Medication } from "@/types/medication";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { cn } from "@/lib/utils";

interface MedicationCardProps {
  medication: Medication;
  onMarkTaken: (id: string) => void;
  animationDelay?: number;
}

export function MedicationCard({ medication, onMarkTaken, animationDelay = 0 }: MedicationCardProps) {
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  return (
    <Card 
      className={cn(
        "animate-slide-up overflow-hidden transition-all duration-300",
        medication.taken && "border-success/30 bg-success/5"
      )}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <CardContent className="p-0">
        <div className="flex items-center gap-4 p-5">
          <div className={cn(
            "flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl transition-colors",
            medication.taken ? "bg-success/20" : "bg-primary/10"
          )}>
            {medication.taken ? (
              <Check className="h-7 w-7 text-success" />
            ) : (
              <Pill className="h-7 w-7 text-primary" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-title font-semibold text-foreground truncate">
              {medication.name}
            </h3>
            <p className="text-body text-muted-foreground">{medication.dosage}</p>
            {medication.instructions && (
              <p className="text-sm text-muted-foreground/80 mt-1 truncate">
                {medication.instructions}
              </p>
            )}
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span className="text-label">{formatTime(medication.time)}</span>
            </div>
            
            {!medication.taken ? (
              <Button
                variant="success"
                size="sm"
                onClick={() => onMarkTaken(medication.id)}
                className="min-w-[100px]"
              >
                <Check className="h-4 w-4" />
                Take Now
              </Button>
            ) : (
              <span className="text-label text-success flex items-center gap-1">
                <Check className="h-4 w-4" />
                Taken
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
