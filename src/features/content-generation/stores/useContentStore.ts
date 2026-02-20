import { create } from 'zustand';
import { supabase } from '@/shared/lib/supabase';

export interface GeneratedPost {
    id: string;
    campaign_id: string;
    brand_id: string;
    type: 'image' | 'video' | 'carousel' | 'text';
    platform: string;
    content_data: {
        headline?: string;
        caption: string;
        image_url?: string;
        visual_context?: string;
    };
    engagement_prediction: number;
    ai_reasoning: string;
    status: 'draft' | 'approved' | 'scheduled' | 'published';
    created_at: string;
}

export interface ContentCampaign {
    id: string;
    brand_id: string;
    name: string;
    goal: string;
    theme?: string;
    status: 'draft' | 'active' | 'completed';
}

interface ContentState {
    campaigns: ContentCampaign[];
    posts: GeneratedPost[];
    isGenerating: boolean;

    fetchContent: (brandId: string) => Promise<void>;
    generateContent: (params: {
        brandId: string;
        goal: string;
        platform: string;
        theme?: string;
        engine?: string;
    }) => Promise<void>;
    updatePostStatus: (postId: string, status: GeneratedPost['status']) => Promise<void>;
}

export const useContentStore = create<ContentState>((set) => ({
    campaigns: [],
    posts: [],
    isGenerating: false,

    fetchContent: async (brandId) => {
        const { data: campaignData, error: campaignError } = await supabase
            .from('content_campaigns')
            .select('*')
            .eq('brand_id', brandId);

        const { data: postData, error: postError } = await supabase
            .from('generated_content')
            .select('*')
            .eq('brand_id', brandId);

        if (campaignError || postError) {
            console.error('Error fetching content:', campaignError || postError);
            return;
        }

        set({
            campaigns: campaignData || [],
            posts: postData || []
        });
    },

    generateContent: async (params) => {
        set({ isGenerating: true });

        try {
            const { data, error } = await supabase.functions.invoke('content-generation', {
                body: params
            });

            if (error) throw error;

            if (data.campaign && data.posts) {
                set(state => ({
                    campaigns: [data.campaign, ...state.campaigns],
                    posts: [...data.posts, ...state.posts]
                }));
            }
        } catch (error) {
            console.error('Content generation failed:', error);
        } finally {
            set({ isGenerating: false });
        }
    },

    updatePostStatus: async (postId, status) => {
        const { error } = await supabase
            .from('generated_content')
            .update({ status })
            .eq('id', postId);

        if (error) {
            console.error('Error updating post status:', error);
            return;
        }

        set(state => ({
            posts: state.posts.map(p => p.id === postId ? { ...p, status } : p)
        }));
    }
}));
