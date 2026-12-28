"use client";

import { createClient } from '@/lib/supabase/client';

// TODO: Handle and show errors

export default function GoogleAuthButton() {
    const handleGoogleLogin = async () => {
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
        if (error) {
            //setError(error.message);
        }
    }

    return (
        <button
            type="button"
            onClick={handleGoogleLogin}
            className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-100"
        >
            Google
        </button>
    )
}