import { MessageCircle, Phone, Plus, Settings } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function QuickActions() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-title">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="medication" className="h-auto flex-col gap-2 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Plus className="h-5 w-5 text-primary" />
            </div>
            <span className="text-label">Add Medicine</span>
          </Button>
          
          <Button variant="medication" className="h-auto flex-col gap-2 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
              <MessageCircle className="h-5 w-5 text-success" />
            </div>
            <span className="text-label">WhatsApp Reminder</span>
          </Button>
          
          <Button variant="medication" className="h-auto flex-col gap-2 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <Phone className="h-5 w-5 text-accent" />
            </div>
            <span className="text-label">Call Caregiver</span>
          </Button>
          
          <Button variant="medication" className="h-auto flex-col gap-2 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
              <Settings className="h-5 w-5 text-muted-foreground" />
            </div>
            <span className="text-label">Settings</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
