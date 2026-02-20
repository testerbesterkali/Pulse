import { useBrandStore } from '../stores/brand-store';
import { Target, Search, ArrowRight, Shield, Zap, Globe, Loader2 } from 'lucide-react';
import { cn } from '@/shared/utils';

export function CompetitorDashboard() {
    const { competitors, isDiscovering, discoverCompetitors, selectedBrandId } = useBrandStore();

    const handleDiscover = () => {
        if (selectedBrandId) {
            discoverCompetitors(selectedBrandId);
        }
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Discovery Header Card */}
            <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-3xl p-8 border border-primary/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 text-primary/10 group-hover:scale-110 transition-transform duration-500">
                    <Target size={120} />
                </div>

                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-3xl font-bold text-foreground mb-4">Competitor Intelligence</h2>
                    <p className="text-lg text-muted-foreground mb-6">
                        Discover local and global competitors, monitor their visual identity shifts, and stay ahead with AI-driven response strategies.
                    </p>

                    <button
                        onClick={handleDiscover}
                        disabled={isDiscovering}
                        className={cn(
                            "px-8 py-3.5 rounded-2xl font-bold flex items-center gap-3 transition-all",
                            isDiscovering
                                ? "bg-secondary text-muted-foreground cursor-not-allowed"
                                : "bg-primary text-white hover:shadow-xl hover:shadow-primary/30 active:scale-95"
                        )}
                    >
                        {isDiscovering ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Scanning Market Ecosystem...
                            </>
                        ) : (
                            <>
                                <Search size={20} />
                                Discover New Competitors
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Competitors Grid & Battle Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {competitors.length === 0 && !isDiscovering ? (
                    <div className="lg:col-span-2 py-20 bg-white rounded-3xl border-2 border-dashed border-border flex flex-col items-center text-center px-8">
                        <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-6 text-muted-foreground">
                            <Globe size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">No Competitors Tracked</h3>
                        <p className="text-muted-foreground max-w-md">
                            Start by discovering competitors to unlock side-by-side DNA comparisons and strategic engagement benchmarking.
                        </p>
                    </div>
                ) : (
                    competitors.map((competitor) => (
                        <div key={competitor.id} className="bg-white rounded-3xl p-6 border border-border hover:border-primary/20 transition-all hover:shadow-lg">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    {competitor.dna_profile?.logo_url ? (
                                        <div className="w-12 h-12 bg-white rounded-xl border border-border flex items-center justify-center p-1.5 overflow-hidden shadow-sm transition-transform hover:scale-105">
                                            <img src={competitor.dna_profile.logo_url} alt={competitor.name} className="w-full h-full object-contain" />
                                        </div>
                                    ) : (
                                        <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center font-bold text-primary shadow-sm">
                                            {competitor.name.charAt(0)}
                                        </div>
                                    )}
                                    <div>
                                        <h4 className="font-bold text-lg">{competitor.name}</h4>
                                        <a href={competitor.website_url} target="_blank" className="text-sm text-primary hover:underline flex items-center gap-1">
                                            {new URL(competitor.website_url).hostname} <ArrowRight size={12} />
                                        </a>
                                    </div>
                                </div>
                                <div className="px-3 py-1 bg-green-500/10 text-green-600 rounded-full text-xs font-bold uppercase tracking-wider">
                                    Active Monitor
                                </div>
                            </div>

                            {/* DNA Comparison Bar */}
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-secondary/50 rounded-2xl border border-secondary">
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-1">
                                            <Shield size={10} /> Brand Archetype
                                        </p>
                                        <p className="font-bold text-foreground">
                                            {competitor.dna_profile?.voice_profile.archetype || 'Analyzing...'}
                                        </p>
                                    </div>
                                    <div className="p-4 bg-secondary/50 rounded-2xl border border-secondary">
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-1">
                                            <Zap size={10} /> Market Position
                                        </p>
                                        <p className="font-bold text-foreground">Premium Challenger</p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">Visual DNA Comparison</p>
                                    <div className="flex items-center gap-4">
                                        <div className="flex-1 space-y-2">
                                            <div className="flex justify-between text-[10px] font-bold">
                                                <span>YOU</span>
                                                <span>THEM</span>
                                            </div>
                                            <div className="h-4 rounded-full bg-secondary overflow-hidden flex">
                                                <div
                                                    className="h-full bg-primary"
                                                    style={{ width: '45%' }}
                                                />
                                                <div
                                                    className="h-full bg-black/20"
                                                    style={{ width: '10%' }}
                                                />
                                                <div
                                                    className="h-full"
                                                    style={{ width: '45%', backgroundColor: competitor.dna_profile?.visual_identity.colors.primary[0] }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}

                {/* Loading Skeleton during discovery */}
                {isDiscovering && Array.from({ length: 2 }).map((_, i) => (
                    <div key={i} className="bg-white rounded-3xl p-6 border border-border animate-pulse">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-secondary rounded-xl" />
                            <div className="space-y-2">
                                <div className="h-4 w-32 bg-secondary rounded" />
                                <div className="h-3 w-20 bg-secondary rounded" />
                            </div>
                        </div>
                        <div className="flex gap-4 mb-6">
                            <div className="h-16 flex-1 bg-secondary rounded-2xl" />
                            <div className="h-16 flex-1 bg-secondary rounded-2xl" />
                        </div>
                        <div className="h-8 bg-secondary rounded-full" />
                    </div>
                ))}
            </div>
        </div>
    );
}
