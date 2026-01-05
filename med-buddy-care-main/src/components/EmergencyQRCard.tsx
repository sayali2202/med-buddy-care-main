import { useState } from "react";
import { QrCode, Download, Share2, Phone, Heart, AlertCircle, User } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { UserProfile } from "@/types/medication";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

interface EmergencyQRCardProps {
  profile: UserProfile;
}

export function EmergencyQRCard({ profile }: EmergencyQRCardProps) {
  const [showFullCard, setShowFullCard] = useState(false);

  // Generate QR code data URL (simplified - in production use a proper QR library)
  const qrData = encodeURIComponent(
    JSON.stringify({
      name: profile.name,
      age: profile.age,
      bloodType: profile.bloodType,
      allergies: profile.allergies,
      conditions: profile.conditions,
      emergencyContact: profile.emergencyContact,
    })
  );

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrData}`;

  return (
    <Card className="border-destructive/20 bg-gradient-to-br from-destructive/5 to-transparent">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
            <QrCode className="h-6 w-6 text-destructive" />
          </div>
          <div>
            <CardTitle className="text-title">Emergency Medical Card</CardTitle>
            <CardDescription className="text-body">
              Quick access to vital health information
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-6 sm:flex-row">
          <div className="flex-shrink-0">
            <img
              src={qrCodeUrl}
              alt="Emergency QR Code"
              className="h-32 w-32 rounded-lg border"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="text-body text-muted-foreground">
              Scan this QR code to instantly access emergency medical information. 
              Share with caregivers or emergency responders.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
                Download
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </div>

        <Dialog open={showFullCard} onOpenChange={setShowFullCard}>
          <DialogTrigger asChild>
            <Button variant="secondary" className="w-full" size="lg">
              <Heart className="h-5 w-5" />
              View Full Medical Card
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                Emergency Medical Information
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="rounded-xl border bg-muted/50 p-4">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-label text-muted-foreground">Patient</p>
                    <p className="text-body-lg font-semibold">{profile.name}</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-label text-muted-foreground">Age</p>
                    <p className="text-body font-medium">{profile.age} years</p>
                  </div>
                  <div>
                    <p className="text-label text-muted-foreground">Blood Type</p>
                    <p className="text-body font-medium">{profile.bloodType || "Unknown"}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4">
                <p className="text-label font-semibold text-destructive">Allergies</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {profile.allergies.map((allergy) => (
                    <span
                      key={allergy}
                      className="rounded-full bg-destructive/10 px-3 py-1 text-sm font-medium text-destructive"
                    >
                      {allergy}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border bg-muted/50 p-4">
                <p className="text-label font-semibold text-foreground">Medical Conditions</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {profile.conditions.map((condition) => (
                    <span
                      key={condition}
                      className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                    >
                      {condition}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-success/30 bg-success/5 p-4">
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-success" />
                  <p className="text-label font-semibold text-success">Emergency Contact</p>
                </div>
                <div className="mt-2">
                  <p className="text-body-lg font-semibold">{profile.emergencyContact.name}</p>
                  <p className="text-body text-muted-foreground">
                    {profile.emergencyContact.relationship}
                  </p>
                  <a
                    href={`tel:${profile.emergencyContact.phone}`}
                    className="mt-2 inline-flex items-center gap-2 text-body-lg font-semibold text-success hover:underline"
                  >
                    <Phone className="h-4 w-4" />
                    {profile.emergencyContact.phone}
                  </a>
                </div>
              </div>

              <Button variant="success" className="w-full" size="lg">
                <Phone className="h-5 w-5" />
                Call Emergency Contact
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
