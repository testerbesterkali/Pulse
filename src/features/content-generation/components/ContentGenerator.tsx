import { useState } from 'react';
import { useContentStore, GeneratedPost } from '../stores/useContentStore';
import { useBrandStore } from '../../../features/brand-extraction/stores/brand-store';
import { Sparkles, Globe, Zap, Loader2, Send, Edit2, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { cn } from '@/shared/utils';

export function ContentGenerator() {
    const { isGenerating, generateContent, posts, updatePostStatus } = useContentStore();
    const { selectedBrandId } = useBrandStore();
    const [isOpen, setIsOpen] = useState(false);

    const [params, setParams] = useState({
        platform: 'LinkedIn',
        goal: 'Engagement',
        theme: '',
        engine: 'dall-e-3'
    });

    const handleGenerate = async () => {
        if (!selectedBrandId) return;
        await generateContent({
            brandId: selectedBrandId,
            ...params
        });
        setIsOpen(false);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-foreground">Content Factory</h2>
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-primary hover:bg-primary/90 text-white px-8 py-3.5 rounded-2xl font-bold flex items-center gap-3 transition-all hover:shadow-xl hover:shadow-primary/30 active:scale-95"
                >
                    <Sparkles size={20} />
                    Launch Magic Creator
                </button>
            </div>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-xl rounded-[40px] p-10 border border-border shadow-2xl animate-scale-in">
                        <h3 className="text-3xl font-bold mb-2 flex items-center gap-3">
                            <Sparkles className="text-primary" size={28} />
                            Magic Creator
                        </h3>
                        <p className="text-muted-foreground mb-8">Set your parameters and let our AI assemble your campaign.</p>

                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Platform</label>
                                    <select
                                        value={params.platform}
                                        onChange={(e) => setParams(p => ({ ...p, platform: e.target.value }))}
                                        className="w-full bg-secondary/50 border border-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    >
                                        {['LinkedIn', 'Twitter', 'Instagram', 'Pinterest'].map(plat => (
                                            <option key={plat} value={plat}>{plat}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Primary Goal</label>
                                    <select
                                        value={params.goal}
                                        onChange={(e) => setParams(p => ({ ...p, goal: e.target.value }))}
                                        className="w-full bg-secondary/50 border border-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    >
                                        {['Engagement', 'Awareness', 'Lead Gen', 'Retention'].map(g => (
                                            <option key={g} value={g}>{g}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Visual Engine (AI Stack)</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={() => setParams(p => ({ ...p, engine: 'dall-e-3' }))}
                                        className={cn(
                                            "p-4 rounded-2xl border-2 transition-all flex flex-col gap-2 items-start text-left",
                                            params.engine === 'dall-e-3'
                                                ? "border-primary bg-primary/5 ring-4 ring-primary/10"
                                                : "border-border bg-secondary/30 hover:border-primary/50"
                                        )}
                                    >
                                        <div className="flex items-center gap-2 font-bold">
                                            <Zap size={16} className={params.engine === 'dall-e-3' ? "text-primary" : "text-muted-foreground"} />
                                            DALL-E 3
                                        </div>
                                        <span className="text-[10px] text-muted-foreground leading-tight">Premium high-fidelity visuals (via OpenAI)</span>
                                    </button>
                                    <button
                                        onClick={() => setParams(p => ({ ...p, engine: 'pollinations' }))}
                                        className={cn(
                                            "p-4 rounded-2xl border-2 transition-all flex flex-col gap-2 items-start text-left",
                                            params.engine === 'pollinations'
                                                ? "border-primary bg-primary/5 ring-4 ring-primary/10"
                                                : "border-border bg-secondary/30 hover:border-primary/50"
                                        )}
                                    >
                                        <div className="flex items-center gap-2 font-bold">
                                            <Sparkles size={16} className={params.engine === 'pollinations' ? "text-primary" : "text-muted-foreground"} />
                                            Pollinations
                                        </div>
                                        <span className="text-[10px] text-muted-foreground leading-tight">Rapid experimentation & free artistic style</span>
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Campaign Theme (Optional)</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Sustainable Fashion vs Fast Fashion"
                                    value={params.theme}
                                    onChange={(e) => setParams(p => ({ ...p, theme: e.target.value }))}
                                    className="w-full bg-secondary/50 border border-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <div className="pt-4 flex gap-4">
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="flex-1 bg-secondary text-foreground font-bold py-4 rounded-2xl hover:bg-secondary/80 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleGenerate}
                                    className="flex-[2] bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                                >
                                    Generate Variants
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Results Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {isGenerating ? (
                    <div className="lg:col-span-2 flex flex-col items-center justify-center py-20 text-center animate-pulse">
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                            <Loader2 className="animate-spin text-primary" size={40} />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Assembling Content Variants</h3>
                        <p className="text-muted-foreground max-w-sm">Applying Brand DNA, optimizing for {params.platform}, and predicting engagement scores...</p>
                    </div>
                ) : posts.length === 0 ? (
                    <div className="lg:col-span-2 py-32 bg-white rounded-3xl border-2 border-dashed border-border flex flex-col items-center text-center px-8">
                        <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-6 text-muted-foreground">
                            <Zap size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">No Generated Content Yet</h3>
                        <p className="text-muted-foreground max-w-md">
                            Use the Magic Creator to transform your brand identity into publish-ready social media campaigns.
                        </p>
                    </div>
                ) : (
                    posts.map((post) => (
                        <ContentVariantCard
                            key={post.id}
                            post={post}
                            onStatusChange={updatePostStatus}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

function ContentVariantCard({ post, onStatusChange }: { post: GeneratedPost, onStatusChange: (id: string, s: GeneratedPost['status']) => void }) {
    return (
        <div className="bg-white rounded-[32px] overflow-hidden border border-border hover:shadow-xl transition-all group flex flex-col h-full">
            {/* Visual Preview */}
            <div className="relative aspect-[4/3] bg-secondary flex items-center justify-center overflow-hidden">
                {post.content_data.image_url ? (
                    <img
                        src={post.content_data.image_url}
                        alt="Preview"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                ) : (
                    <Sparkles className="text-primary/20" size={60} />
                )}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest text-primary flex items-center gap-1.5 shadow-sm">
                    <Zap size={10} />
                    {post.engagement_prediction}% Predicted
                </div>
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
                    {post.platform}
                </div>
            </div>

            {/* Content Meta */}
            <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h4 className="font-bold text-xl mb-1">{post.content_data.headline}</h4>
                        <div className="flex items-center gap-2">
                            <div className="px-2 py-0.5 bg-secondary rounded-md text-[10px] font-bold text-muted-foreground uppercase">
                                {post.type}
                            </div>
                            <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                                <CheckCircle2 size={10} className="text-green-500" />
                                Brand DNA Applied
                            </div>
                        </div>
                    </div>
                    <button className="text-muted-foreground hover:text-foreground">
                        <MoreHorizontal size={20} />
                    </button>
                </div>

                <p className="text-muted-foreground text-sm line-clamp-3 mb-6 relative">
                    {post.content_data.caption}
                </p>

                <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                            <Edit2 size={18} />
                        </button>
                        <button className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                            <Globe size={18} />
                        </button>
                    </div>

                    <button
                        onClick={() => onStatusChange(post.id, 'approved')}
                        disabled={post.status === 'approved'}
                        className={cn(
                            "px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2",
                            post.status === 'approved'
                                ? "bg-green-500/10 text-green-600 cursor-default"
                                : "bg-primary text-white hover:shadow-lg hover:shadow-primary/20 active:scale-95"
                        )}
                    >
                        {post.status === 'approved' ? (
                            <>
                                <CheckCircle2 size={16} />
                                Approved
                            </>
                        ) : (
                            <>
                                <Send size={16} />
                                Approve & Queue
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
