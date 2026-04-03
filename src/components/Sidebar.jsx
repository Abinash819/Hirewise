import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  Briefcase, 
  Upload, 
  PlaySquare, 
  Users, 
  BarChart3, 
  LogOut 
} from "lucide-react";

export function Sidebar() {
  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Create Job", path: "/job-upload", icon: <Briefcase size={20} /> },
    { name: "Upload Resumes", path: "/resume-upload", icon: <Upload size={20} /> },
    { name: "Run Analysis", path: "/analysis", icon: <PlaySquare size={20} /> },
    { name: "Candidate Rankings", path: "/candidates", icon: <Users size={20} /> },
    { name: "Analytics", path: "/analytics", icon: <BarChart3 size={20} /> },
  ];

  return (
    <div className="flex flex-col w-64 h-screen bg-card border-r border-border backdrop-blur-xl bg-opacity-80 p-4 transition-all duration-300 shadow-xl">
      <div className="flex items-center gap-3 px-2 py-4 mb-6">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-500 shadow-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">H</span>
        </div>
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
          HireWise
        </h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 group relative overflow-hidden ${
                isActive
                  ? "text-primary bg-primary/10 shadow-[inset_4px_0_0_0_hsl(var(--primary))]"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground hover:translate-x-1"
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-2 border-t border-border mt-auto pt-4">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-left text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors font-medium">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
