import { create } from 'zustand';
import { supabase } from '@/shared/lib/supabase';
import type { User } from '@supabase/supabase-js';

interface Profile {
    id: string;
    team_id: string | null;
    role: 'owner' | 'admin' | 'editor' | 'viewer';
    full_name: string | null;
    avatar_url: string | null;
}

interface AuthState {
    user: User | null;
    profile: Profile | null;
    isLoading: boolean;
    initialized: boolean;

    setSession: (user: User | null) => Promise<void>;
    fetchProfile: (userId: string) => Promise<void>;
    signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    profile: null,
    isLoading: true,
    initialized: false,

    setSession: async (user) => {
        set({ user, isLoading: !!user });
        if (user) {
            await get().fetchProfile(user.id);
        } else {
            set({ profile: null, isLoading: false, initialized: true });
        }
    },

    fetchProfile: async (userId) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single();

            if (error) throw error;
            set({ profile: data, isLoading: false, initialized: true });
        } catch (error) {
            console.error('Error fetching profile:', error);
            set({ profile: null, isLoading: false, initialized: true });
        }
    },

    signOut: async () => {
        await supabase.auth.signOut();
        set({ user: null, profile: null });
    },
}));
