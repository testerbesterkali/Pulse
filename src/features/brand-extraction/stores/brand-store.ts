import { create } from 'zustand';
import { supabase } from '@/shared/lib/supabase';

export interface BrandDNA {
    logo_url?: string | null;
    visual_identity: {
        colors: {
            primary: string[];
            secondary: string[];
            neutrals: string[];
        };
        typography: {
            headings: { family: string; weights: number[] };
            body: { family: string; weights: number[] };
        };
    };
    voice_profile: {
        archetype: string;
        tone_adjectives: string[];
    };
}

export interface Brand {
    id: string;
    name: string;
    website_url: string;
    status: 'extracting' | 'active' | 'paused';
    dna_profile: BrandDNA | null;
}

export interface Competitor {
    id: string;
    brand_id: string;
    name: string;
    website_url: string;
    dna_profile: BrandDNA | null;
    monitoring_status: 'active' | 'paused';
}

interface BrandState {
    brands: Brand[];
    competitors: Competitor[];
    selectedBrandId: string | null;
    isExtracting: boolean;
    isDiscovering: boolean;

    fetchBrands: (teamId: string) => Promise<void>;
    extractBrand: (url: string, teamId: string) => Promise<string | null>;
    setSelectedBrand: (id: string | null) => void;
    fetchCompetitors: (brandId: string) => Promise<void>;
    discoverCompetitors: (brandId: string) => Promise<void>;
    enableDemoMode: () => void;
}

export const useBrandStore = create<BrandState>((set, get) => ({
    brands: [],
    competitors: [],
    selectedBrandId: null,
    isExtracting: false,
    isDiscovering: false,

    enableDemoMode: () => {
        const mockBrand: Brand = {
            id: 'demo-brand',
            name: 'Pulse AI',
            website_url: 'https://pulse-ai.example.com',
            status: 'active',
            dna_profile: {
                logo_url: 'https://api.dicebear.com/7.x/initials/svg?seed=Pulse&backgroundColor=FF5C39',
                visual_identity: {
                    colors: {
                        primary: ['#FF5C39'],
                        secondary: ['#1F2937'],
                        neutrals: ['#F8F9FB']
                    },
                    typography: {
                        headings: { family: 'Inter', weights: [600, 700] },
                        body: { family: 'Inter', weights: [440] }
                    }
                },
                voice_profile: {
                    archetype: 'Creator',
                    tone_adjectives: ['dynamic', 'premium', 'precise']
                }
            }
        };

        const mockCompetitors: Competitor[] = [
            {
                id: 'comp-1',
                brand_id: 'demo-brand',
                name: 'Elevate Global',
                website_url: 'https://elevate-global.example.com',
                monitoring_status: 'active',
                dna_profile: {
                    logo_url: 'https://api.dicebear.com/7.x/initials/svg?seed=Elevate&backgroundColor=1a73e8',
                    visual_identity: {
                        colors: { primary: ['#1a73e8'], secondary: ['#0d47a1'], neutrals: ['#f1f3f4'] },
                        typography: {
                            headings: { family: 'Geist', weights: [700] },
                            body: { family: 'Geist', weights: [440] }
                        }
                    },
                    voice_profile: {
                        archetype: 'Expert',
                        tone_adjectives: ['authoritative', 'precise', 'corporate']
                    }
                }
            }
        ];

        set({
            brands: [mockBrand],
            competitors: mockCompetitors,
            selectedBrandId: 'demo-brand'
        });
    },

    fetchBrands: async (teamId) => {
        const { data, error } = await supabase
            .from('brands')
            .select('*')
            .eq('team_id', teamId);

        if (error) {
            console.error('Error fetching brands:', error);
            return;
        }
        set({ brands: data || [] });
    },

    extractBrand: async (url, teamId) => {
        set({ isExtracting: true });

        try {
            // 1. Create the brand record with 'extracting' status
            const { data: brand, error: createError } = await supabase
                .from('brands')
                .insert({
                    name: new URL(url).hostname,
                    website_url: url,
                    team_id: teamId,
                    status: 'extracting'
                })
                .select()
                .single();

            if (createError) throw createError;

            // 2. Refresh local brands
            set(state => ({ brands: [brand, ...state.brands] }));

            // 3. Call the Edge Function
            const { data, error: functionError } = await supabase.functions.invoke('brand-extraction', {
                body: { url, brandId: brand.id }
            });

            if (functionError) throw functionError;

            // 4. Update the brand locally with the results
            set(state => ({
                brands: state.brands.map(b =>
                    b.id === brand.id ? { ...b, ...data.data, status: 'active' } : b
                ),
                isExtracting: false
            }));

            return brand.id;
        } catch (error) {
            console.error('Extraction failed:', error);
            set({ isExtracting: false });
            return null;
        }
    },

    setSelectedBrand: (id) => {
        set({ selectedBrandId: id });
        if (id) {
            get().fetchCompetitors(id);
        }
    },

    fetchCompetitors: async (brandId) => {
        const { data, error } = await supabase
            .from('competitors')
            .select('*')
            .eq('brand_id', brandId);

        if (error) {
            console.error('Error fetching competitors:', error);
            return;
        }
        set({ competitors: data || [] });
    },

    discoverCompetitors: async (brandId) => {
        set({ isDiscovering: true });
        try {
            const { error } = await supabase.functions.invoke('competitor-discovery', {
                body: { brandId }
            });

            if (error) throw error;

            // Refresh competitors after discovery
            await get().fetchCompetitors(brandId);
        } catch (error) {
            console.error('Competitor discovery failed:', error);
        } finally {
            set({ isDiscovering: false });
        }
    }
}));
