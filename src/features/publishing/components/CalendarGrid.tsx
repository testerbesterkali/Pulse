import { ChevronLeft, ChevronRight, LayoutGrid, List, ChevronDown, Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/shared/utils";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

const scheduledPosts = {
    1: ["https://images.unsplash.com/photo-1544191136-15024b8939c3?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop"],
    6: ["https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1518770660439-4636190af475?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=100&h=100&fit=crop"],
    10: ["https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=100&h=100&fit=crop"],
    15: ["https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=100&h=100&fit=crop"],
    19: ["https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=100&h=100&fit=crop"],
    28: ["https://images.unsplash.com/photo-1433086566808-c6964fe815de?w=100&h=100&fit=crop", "https://images.unsplash.com/photo-1418065460487-3e41a6c2e35e?w=100&h=100&fit=crop"],
};

export function CalendarGrid() {
    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-border h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-foreground">Your Scedule</h3>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-secondary/50 rounded-xl px-2 py-1 border border-border/50">
                        <button className="p-1 hover:bg-white rounded-lg transition-colors"><ChevronLeft size={18} /></button>
                        <span className="text-sm font-bold min-w-[100px] text-center">Today</span>
                        <button className="p-1 hover:bg-white rounded-lg transition-colors"><ChevronRight size={18} /></button>
                    </div>
                    <span className="text-lg font-bold text-foreground">19 Sept 2024</span>
                </div>
            </div>

            <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 text-sm font-semibold text-foreground hover:bg-secondary px-3 py-1.5 rounded-xl transition-colors">
                        Scoial Account
                        <ChevronDown size={16} className="text-muted-foreground" />
                    </button>
                    <button className="flex items-center gap-2 text-sm font-semibold text-foreground hover:bg-secondary px-3 py-1.5 rounded-xl transition-colors">
                        Post Status
                        <ChevronDown size={16} className="text-muted-foreground" />
                    </button>
                </div>

                <div className="flex items-center gap-2 p-1 bg-secondary/50 rounded-xl border border-border/50">
                    <button className="p-2 bg-white shadow-sm rounded-lg text-primary"><LayoutGrid size={18} /></button>
                    <button className="p-2 text-muted-foreground hover:text-foreground"><List size={18} /></button>
                    <button className="p-2 text-muted-foreground hover:text-foreground"><CalendarIcon size={18} /></button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-px bg-border flex-1 rounded-2xl overflow-hidden border border-border">
                {days.map(day => (
                    <div key={day} className="bg-secondary/30 p-3 text-xs font-bold text-muted-foreground text-center">
                        {day}
                    </div>
                ))}
                {calendarDays.map((date) => (
                    <div key={date} className="bg-white p-2 min-h-[100px] hover:bg-secondary/10 transition-colors group flex flex-col relative">
                        {date === 1 || date === 10 || date === 19 || date === 28 ? (
                            <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary" />
                        ) : null}
                        <span className={cn(
                            "text-xs font-bold mb-2",
                            date === 19 ? "text-primary flex items-center justify-center w-6 h-6 bg-primary/10 rounded-full" : "text-foreground"
                        )}>
                            {date}
                        </span>
                        <div className="flex flex-wrap gap-1 mt-auto">
                            {scheduledPosts[date as keyof typeof scheduledPosts]?.map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    alt={`Post ${i}`}
                                    className="w-6 h-6 rounded-md object-cover border border-border group-hover:scale-110 transition-transform shadow-sm"
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
