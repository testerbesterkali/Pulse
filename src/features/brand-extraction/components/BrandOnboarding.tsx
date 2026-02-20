import { useState } from 'react';
import { useBrandStore } from '../stores/brand-store';
import { useAuthStore } from '@/shared/stores/auth-store';
import { Loader2, Globe, Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '@/shared/utils';

export function BrandOnboarding() {
    const [url, setUrl] = useState('');
    const extractBrand = useBrandStore((state) => state.extractBrand);
    const isExtracting = useBrandStore((state) => state.isExtracting);
    const profile = useAuthStore((state) => state.profile);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url || !profile?.team_id) return;

        await extractBrand(url, profile.team_id);
    };

    return (
        <div className="max-w-2xl mx-auto py-20 px-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8 animate-fade-in">
                <Sparkles size={16} />
                Module 1: Intelligent Extraction
            </div>

            <h2 className="text-4xl font-bold text-foreground mb-4 tracking-tight">
                Define your Brand DNA
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
                Enter your website URL, and our AI will extract your visual identity,
                voice, and competitive positioning in seconds.
            </p>

            <div className="space-y-6">
                <form onSubmit={handleSubmit} className="relative group">
                    <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-muted-foreground transition-colors group-focus-within:text-primary">
                        <Globe size={20} />
                    </div>
                    <input
                        type="url"
                        placeholder="https://yourbrand.com"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        disabled={isExtracting}
                        className={cn(
                            "w-full bg-white border-2 border-border rounded-3xl py-6 pl-16 pr-44 text-lg focus:outline-none focus:border-primary/50 transition-all shadow-xl shadow-black/5",
                            isExtracting && "opacity-50"
                        )}
                        required
                    />
                    <button
                        type="submit"
                        disabled={isExtracting || !url}
                        className="absolute inset-y-2 right-2 px-8 bg-primary hover:bg-primary/90 text-white rounded-2xl font-bold flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100"
                    >
                        {isExtracting ? (
                            <>
                                <Loader2 size={20} className="animate-spin" />
                                Analyzing...
                            </>
                        ) : (
                            <>
                                Analyze Brand
                                <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>

            </div>

            <div className="grid grid-cols-3 gap-6 mt-16 text-left">
                {[
                    { title: "Visual Identity", desc: "Colors, typography, and logo extraction." },
                    { title: "Voice Profile", desc: "Tone, archetypes, and messaging style." },
                    { title: "Positioning", desc: "Competitive DNA and market placement." },
                ].map((item, i) => (
                    <div key={i} className="p-6 bg-white rounded-2xl border border-border shadow-sm">
                        <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
