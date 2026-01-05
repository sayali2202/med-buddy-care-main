import { Bell, Menu, User } from "lucide-react";
import { Button } from "./ui/button";

interface HeaderProps {
  userName: string;
  onMenuClick?: () => void;
}

export function Header({ userName, onMenuClick }: HeaderProps) {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-lg">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onMenuClick}
            className="lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </Button>
          <div>
            <h1 className="text-title font-bold text-primary">Med Buddy</h1>
            <p className="text-label text-muted-foreground">{currentDate}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
            <Bell className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground">
              2
            </span>
          </Button>
          <div className="hidden items-center gap-3 sm:flex">
            <div className="text-right">
              <p className="text-label text-foreground">Hello, {userName.split(" ")[0]}</p>
              <p className="text-sm text-muted-foreground">Stay healthy!</p>
            </div>
            <Button variant="secondary" size="icon-lg" className="rounded-full" aria-label="User profile">
              <User className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
