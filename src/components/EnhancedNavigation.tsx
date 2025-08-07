import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Search, Plus, Bell, ChevronDown, Zap, Command, Globe } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "./ui/command";
import { 
  FileText, 
  Calendar, 
  Target, 
  Server, 
  Building2,
  Clock,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

const quickActions = [
  { id: "create-control", label: "Create New Control", icon: Plus, shortcut: "Ctrl+N" },
  { id: "schedule-test", label: "Schedule Testing", icon: Calendar, shortcut: "Ctrl+T" },
  { id: "risk-assessment", label: "Risk Assessment", icon: Target, shortcut: "Ctrl+R" },
  { id: "view-itgc", label: "View ITGC Controls", icon: Server, shortcut: "Alt+I" },
  { id: "view-business", label: "View Business Controls", icon: Building2, shortcut: "Alt+B" },
];

const recentItems = [
  { id: "CTRL-001", name: "User Access Review", type: "ITGC", status: "Effective" },
  { id: "BIZ-002", name: "Revenue Recognition", type: "Business", status: "Needs Attention" },
  { id: "CTRL-004", name: "Database Access", type: "ITGC", status: "Deficient" },
];

interface EnhancedNavigationProps {
  onSectionChange: (section: string) => void;
}

export function EnhancedNavigation({ onSectionChange }: EnhancedNavigationProps) {
  const { t, i18n } = useTranslation();
  const [commandOpen, setCommandOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleCommand = (commandId: string) => {
    console.log(`Executing command: ${commandId}`);
    setCommandOpen(false);
    
    // Handle navigation commands
    if (commandId === "view-itgc") onSectionChange("itgc");
    if (commandId === "view-business") onSectionChange("business");
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-background border-b border-border">
        <div className="flex h-16 items-center justify-between px-6">
          {/* Logo and Navigation Links */}
                      <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-medium">H</span>
              </div>
              <span className="font-medium">{t('Harel_2030')}</span>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="text-foreground hover:text-primary transition-colors">{t('Dashboard')}</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">{t('Controls')}</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">{t('Testing')}</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">{t('Reports')}</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">{t('Audit_Trail')}</a>
            </div>
          </div>

          {/* Enhanced Search and Actions */}
          <div className="flex items-center gap-4">
            {/* Command Bar */}
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder={t('Search_or_command')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setCommandOpen(true)}
                className="w-80 ps-10 pe-20"
              />
              <div className="absolute end-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                  <Command className="h-3 w-3" />K
                </kbd>
              </div>
            </div>

            {/* Quick Action Button */}
            <Button variant="outline" onClick={() => setCommandOpen(true)} className="hidden sm:flex">
              <Zap className="w-4 h-4 me-2" />
              {t('Quick_Actions')}
            </Button>

            <Button className="hidden sm:flex">
              <Plus className="w-4 h-4 me-2" />
              {t('New_Project')}
            </Button>

            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-4 h-4" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-destructive">
                3
              </Badge>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Globe className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => i18n.changeLanguage('en')}>English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => i18n.changeLanguage('he')}>עברית</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:block">John Doe</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>{t('Profile_Settings')}</DropdownMenuItem>
                <DropdownMenuItem>{t('Team_Management')}</DropdownMenuItem>
                <DropdownMenuItem>{t('Preferences')}</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>{t('Sign_Out')}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </nav>

      {/* Command Dialog */}
      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          
          <CommandGroup heading="Quick Actions">
            {quickActions.map((action) => (
              <CommandItem key={action.id} onSelect={() => handleCommand(action.id)}>
                <action.icon className="me-2 h-4 w-4" />
                <span>{action.label}</span>
                <span className="ms-auto text-xs text-muted-foreground">{action.shortcut}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          
          <CommandSeparator />
          
          <CommandGroup heading="Recent Controls">
            {recentItems.map((item) => (
              <CommandItem key={item.id}>
                <FileText className="me-2 h-4 w-4" />
                <span>{item.name}</span>
                <Badge variant="outline" className="ms-auto">
                  {item.type}
                </Badge>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}