import { useState } from "react";
import { AlertTriangle, CheckCircle, Info, Search, ShieldAlert } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { InteractionCheck } from "@/types/medication";
import { mockInteractions } from "@/data/mockData";
import { cn } from "@/lib/utils";

export function InteractionChecker() {
  const [drug1, setDrug1] = useState("");
  const [drug2, setDrug2] = useState("");
  const [result, setResult] = useState<InteractionCheck | null>(null);
  const [checked, setChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheck = async () => {
    if (!drug1.trim() || !drug2.trim()) return;
    
    setIsLoading(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Check for mock interactions
    const found = mockInteractions.find(
      (i) =>
        (i.drug1.toLowerCase() === drug1.toLowerCase() &&
          i.drug2.toLowerCase() === drug2.toLowerCase()) ||
        (i.drug1.toLowerCase() === drug2.toLowerCase() &&
          i.drug2.toLowerCase() === drug1.toLowerCase())
    );
    
    setResult(found || null);
    setChecked(true);
    setIsLoading(false);
  };

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case "high":
        return {
          icon: ShieldAlert,
          color: "text-destructive",
          bg: "bg-destructive/10",
          border: "border-destructive/30",
          label: "High Risk",
        };
      case "moderate":
        return {
          icon: AlertTriangle,
          color: "text-warning",
          bg: "bg-warning/10",
          border: "border-warning/30",
          label: "Moderate Risk",
        };
      default:
        return {
          icon: Info,
          color: "text-primary",
          bg: "bg-primary/10",
          border: "border-primary/30",
          label: "Low Risk",
        };
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
            <Search className="h-6 w-6 text-accent" />
          </div>
          <div>
            <CardTitle className="text-title">Drug Interaction Checker</CardTitle>
            <CardDescription className="text-body">
              Check if two medications can be safely taken together
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="drug1" className="text-label text-foreground">
              First Medication
            </label>
            <Input
              id="drug1"
              placeholder="e.g., Warfarin"
              value={drug1}
              onChange={(e) => {
                setDrug1(e.target.value);
                setChecked(false);
              }}
              className="h-12 text-body-lg"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="drug2" className="text-label text-foreground">
              Second Medication
            </label>
            <Input
              id="drug2"
              placeholder="e.g., Aspirin"
              value={drug2}
              onChange={(e) => {
                setDrug2(e.target.value);
                setChecked(false);
              }}
              className="h-12 text-body-lg"
            />
          </div>
        </div>

        <Button
          onClick={handleCheck}
          disabled={!drug1.trim() || !drug2.trim() || isLoading}
          className="w-full"
          size="lg"
        >
          {isLoading ? (
            <span className="animate-pulse-gentle">Checking...</span>
          ) : (
            <>
              <Search className="h-5 w-5" />
              Check Interaction
            </>
          )}
        </Button>

        {checked && (
          <div className="animate-scale-in">
            {result ? (
              <div
                className={cn(
                  "rounded-xl border-2 p-5",
                  getSeverityConfig(result.severity).bg,
                  getSeverityConfig(result.severity).border
                )}
              >
                <div className="flex items-start gap-4">
                  {(() => {
                    const config = getSeverityConfig(result.severity);
                    const Icon = config.icon;
                    return (
                      <div className={cn("rounded-lg p-2", config.bg)}>
                        <Icon className={cn("h-6 w-6", config.color)} />
                      </div>
                    );
                  })()}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-body-lg font-semibold text-foreground">
                        {getSeverityConfig(result.severity).label}
                      </h4>
                    </div>
                    <p className="mt-2 text-body text-muted-foreground">
                      {result.description}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border-2 border-success/30 bg-success/10 p-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-success/20 p-2">
                    <CheckCircle className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <h4 className="text-body-lg font-semibold text-foreground">
                      No Known Interaction
                    </h4>
                    <p className="mt-2 text-body text-muted-foreground">
                      No significant interaction found between {drug1} and {drug2}. 
                      Always consult your healthcare provider for personalized advice.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
