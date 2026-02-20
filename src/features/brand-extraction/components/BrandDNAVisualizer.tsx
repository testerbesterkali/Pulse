import { BrandDNA } from '../stores/brand-store';
import { Palette, Type, MessageSquare, CheckCircle } from 'lucide-react';

interface BrandDNAVisualizerProps {
    dna: BrandDNA;
    brandName: string;
}

export function BrandDNAVisualizer({ dna, brandName }: BrandDNAVisualizerProps) {
    return (
        <div className="bg-white rounded-3xl p-8 border border-border shadow-sm animate-fade-in">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
                <div className="flex items-center gap-4">
                    {dna.logo_url ? (
                        <div className="w-12 h-12 bg-white rounded-2xl border border-border shadow-sm flex items-center justify-center p-2 overflow-hidden">
                            <img src={dna.logo_url} alt={brandName} className="w-full h-full object-contain" />
                        </div>
                    ) : (
                        <div className="w-12 h-12 bg-green-500/10 text-green-600 rounded-2xl flex items-center justify-center shadow-sm">
                            <CheckCircle size={24} />
                        </div>
                    )}
                    <div>
                        <h3 className="text-2xl font-bold text-foreground">{brandName}</h3>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Brand DNA Profile</p>
                    </div>
                </div>
                <div className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full font-medium">
                    Last updated: Just now
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Visual Identity */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2 text-primary font-bold">
                        <Palette size={20} />
                        Visual Identity
                    </div>

                    <div className="space-y-4">
                        <div>
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Primary Palette</p>
                            <div className="flex gap-2">
                                {dna.visual_identity.colors.primary.map((color, i) => (
                                    <div key={i} className="group relative">
                                        <div
                                            className="w-12 h-12 rounded-xl border border-black/5 shadow-sm"
                                            style={{ backgroundColor: color }}
                                        />
                                        <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-1.5 py-0.5 bg-foreground text-background text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                            {color}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Typography</p>
                            <div className="p-3 bg-secondary/50 rounded-xl border border-secondary">
                                <p className="font-semibold" style={{ fontFamily: dna.visual_identity.typography.headings.family }}>
                                    {dna.visual_identity.typography.headings.family}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {dna.visual_identity.typography.body.family}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Voice Profile */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2 text-primary font-bold">
                        <Type size={20} />
                        Voice Profile
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Tone Keywords</p>
                        <div className="flex flex-wrap gap-2">
                            {dna.voice_profile.tone_adjectives.map((tag, i) => (
                                <span key={i} className="px-3 py-1.5 bg-primary/5 text-primary border border-primary/10 rounded-full text-sm font-medium">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Brand Archetype</p>
                        <p className="text-lg font-bold text-foreground">{dna.voice_profile.archetype}</p>
                    </div>
                </div>

                {/* AI Recommendations */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2 text-primary font-bold">
                        <MessageSquare size={20} />
                        AI Strategy
                    </div>
                    <div className="bg-gradient-to-br from-primary/5 to-transparent p-5 rounded-2xl border border-primary/10">
                        <p className="text-sm text-foreground leading-relaxed italic">
                            "Based on the modern and premium tone, we recommend focusing on minimal visuals with high-contrast typography for upcoming campaigns."
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
