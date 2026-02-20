import { Bell, Mail, Search, ChevronDown } from "lucide-react";

export function TopNav() {
    return (
        <div className="flex items-center justify-between px-8 py-4 bg-background/80 backdrop-blur-sm sticky top-0 z-40">
            <div className="flex-1" />

            <nav className="flex items-center bg-white rounded-full p-1.5 shadow-sm border border-border">
                {["Project", "Task", "Tools", "Team", "Analytics"].map((item, i) => (
                    <button
                        key={item}
                        className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${i === 0 ? "bg-secondary text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        {item}
                    </button>
                ))}
            </nav>

            <div className="flex-1 flex justify-end items-center gap-4">
                <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-secondary text-muted-foreground transition-colors">
                    <Mail size={20} />
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-secondary text-muted-foreground relative transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-white" />
                </button>
                <div className="flex items-center gap-2 ml-2 pl-4 border-l border-border h-8">
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                        alt="Profile"
                        className="w-8 h-8 rounded-full border border-border"
                    />
                    <ChevronDown size={14} className="text-muted-foreground" />
                </div>
            </div>
        </div>
    );
}

interface ContentHeaderProps {
    title: string;
    description?: string;
    showSearch?: boolean;
    primaryAction?: {
        label: string;
        icon: React.ElementType;
        onClick?: () => void;
    };
}

export function ContentHeader({ title, description, showSearch = true, primaryAction }: ContentHeaderProps) {
    return (
        <div className="flex items-end justify-between px-8 mb-8">
            <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">{title}</h1>
                {description && <p className="text-muted-foreground">{description}</p>}
            </div>

            <div className="flex items-center gap-4">
                {showSearch && (
                    <div className="relative group w-64">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" size={18} />
                        <input
                            type="text"
                            placeholder="Search ..."
                            className="w-full bg-white border border-border rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                        />
                    </div>
                )}
                {primaryAction && (
                    <button
                        onClick={primaryAction.onClick}
                        className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-primary/20 flex items-center gap-2 transition-transform active:scale-95"
                    >
                        <primaryAction.icon size={18} />
                        {primaryAction.label}
                    </button>
                )}
            </div>
        </div>
    );
}
