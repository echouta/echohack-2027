"use client";

import { createClient } from '@/lib/supabase/client';

// TODO: Handle and show errors

export default function GithubAuthButton() {
    const handleGithubLogin = async () => {
        //setError(null);
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "github",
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
            onClick={handleGithubLogin}
            className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-100"
        >
            GitHub
        </button>
    )
}