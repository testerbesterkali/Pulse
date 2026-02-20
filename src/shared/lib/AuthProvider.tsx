import { useEffect } from 'react';
import { supabase } from '@/shared/lib/supabase';
import { useAuthStore } from '@/shared/stores/auth-store';

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const setSession = useAuthStore((state) => state.setSession);

    useEffect(() => {
        // Check for existing session on mount
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session?.user ?? null);
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setSession(session?.user ?? null);
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, [setSession]);

    return <>{children}</>;
}
