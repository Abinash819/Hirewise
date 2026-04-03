import { Bell, Search, UserCircle } from "lucide-react";

export function Header() {
  return (
    <header className="h-16 flex items-center justify-between px-8 bg-background/60 backdrop-blur-md border-b border-white/5 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-2 max-w-md w-full relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <input 
          type="text" 
          placeholder="Search candidates, jobs..." 
          className="w-full bg-muted/30 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
        />
      </div>

      <div className="flex items-center gap-4 text-muted-foreground">
        <button className="p-2 rounded-full hover:bg-muted/50 hover:text-foreground transition-all relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full border border-background"></span>
        </button>
        <div className="h-8 w-px bg-border mx-2"></div>
        <button className="flex items-center gap-2 text-sm font-medium hover:text-foreground transition-colors">
          <UserCircle size={28} className="text-primary/80" />
          <span>Jane Recruiter</span>
        </button>
      </div>
    </header>
  );
}
