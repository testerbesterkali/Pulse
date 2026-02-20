import { MoreVertical, Plus, Image as ImageIcon, Sparkles, Send, Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import { cn } from "@/shared/utils";

export function CreateScheduleCard() {
    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-border flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-foreground">Create Scedule</h3>
                <button className="text-muted-foreground hover:bg-secondary p-1 rounded-lg transition-colors">
                    <MoreVertical size={20} />
                </button>
            </div>

            <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-2 bg-secondary/50 rounded-full pl-1 pr-3 py-1 border border-border/50">
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Anja"
                        alt="User"
                        className="w-8 h-8 rounded-full border border-white"
                    />
                    <span className="text-sm font-semibold">@AnjasTravel</span>
                    <ChevronDown size={14} className="text-muted-foreground" />
                </div>

                <div className="flex items-center gap-2 flex-1 justify-end">
                    {["linkedin", "instagram", "facebook"].map((platform) => (
                        <button key={platform} className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors">
                            <div className="w-4 h-4 bg-muted-foreground/20 rounded-sm" />
                        </button>
                    ))}
                    <button className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20 hover:bg-primary/20 transition-colors">
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            <div className="flex border-b border-border mb-6">
                {["Post", "Story", "Story"].map((tab, i) => (
                    <button
                        key={i}
                        className={cn(
                            "flex-1 pb-3 text-sm font-medium transition-all relative",
                            i === 0 ? "text-primary" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {tab}
                        {i === 0 && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                <div className="relative rounded-2xl overflow-hidden mb-4 group aspect-[4/3]">
                    <img
                        src="https://images.unsplash.com/photo-1544191136-15024b8939c3?auto=format&fit=crop&q=80&w=800"
                        alt="Preview"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-4">
                        <button className="bg-white/90 backdrop-blur-sm text-foreground p-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-white transition-colors">
                            <ImageIcon size={16} />
                            Change Image
                        </button>
                    </div>
                </div>

                <div className="space-y-4 mb-6">
                    <p className="text-sm text-foreground leading-relaxed">
                        Experience the ultimate thrill of mountain biking as you conquer rugged trails, enjoy breathtaking scenery, and tackle adrenaline-pumping descents. Challenge yourself, push your limits, and embrace the excitement of outdoor adventure on two wheels!
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["#MountainBiking", "#OutdoorAdventure", "#TrailRiding", "#AdrenalineRush"].map(tag => (
                            <span key={tag} className="text-xs font-semibold text-primary hover:underline cursor-pointer">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex gap-2 mb-6">
                    <button className="flex-1 flex items-center justify-center gap-2 bg-secondary/80 hover:bg-secondary border border-border py-2 rounded-xl text-sm font-medium transition-colors">
                        <Sparkles size={16} className="text-primary" />
                        Rewrite With AI
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 bg-secondary/80 hover:bg-secondary border border-border py-2 rounded-xl text-sm font-medium transition-colors">
                        <Send size={16} className="text-primary" />
                        Continue
                    </button>
                </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <CalendarIcon size={16} />
                    Sept 17, 12:22 PM
                    <ChevronDown size={14} />
                </button>
                <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all active:scale-95 shadow-md shadow-primary/20">
                    Schedule
                    <div className="w-px h-4 bg-white/20 mx-1" />
                    <ChevronDown size={14} />
                </button>
            </div>
        </div>
    );
}
