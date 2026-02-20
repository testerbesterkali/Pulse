import { Home, Calendar, Folder, Users, Settings, Clock, HelpCircle, Sparkles } from "lucide-react";
import { cn } from "@/shared/utils";

interface SidebarProps {
    activeId?: string;
    onSelect?: (id: string) => void;
}

const sidebarItems = [
    { icon: Home, label: "Home", id: "home" },
    { icon: Calendar, label: "Schedule", id: "schedule" },
    { icon: Sparkles, label: "Studio", id: "factory" },
    { icon: Folder, label: "Competition", id: "projects" },
    { icon: Users, label: "Team", id: "team" },
    { icon: Clock, label: "Activity", id: "activity" },
    { icon: HelpCircle, label: "Help", id: "help" },
];

export function Sidebar({ activeId = "home", onSelect }: SidebarProps) {
    return (
        <aside className="w-20 border-r border-border bg-white flex flex-col items-center py-8 gap-8 h-screen sticky top-0">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4 cursor-pointer hover:scale-105 transition-transform">
                <div className="w-6 h-6 bg-primary rounded-lg shadow-sm shadow-primary/20" />
            </div>

            <nav className="flex flex-col gap-4 flex-1">
                {sidebarItems.map((item) => {
                    const isActive = item.id === activeId;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onSelect?.(item.id)}
                            className={cn(
                                "p-3 rounded-2xl transition-all duration-200 group relative",
                                isActive
                                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                            )}
                        >
                            <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                            {!isActive && (
                                <span className="absolute left-full ml-4 px-2 py-1 bg-foreground text-background text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                                    {item.label}
                                </span>
                            )}
                        </button>
                    );
                })}
            </nav>

            <button className="text-muted-foreground hover:text-foreground p-3 transition-colors">
                <Settings size={22} />
            </button>
        </aside>
    );
}
