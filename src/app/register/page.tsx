"use client";

import { useState } from "react";
import { useActionState } from "react";
import { createClient } from "@/lib/supabase/client";
import RegisterForm from "@/app/components/RegisterForm"
import Link from 'next/link'

export default function RegisterPage() {
    const [error, setError] = useState<string | null>(null);

    async function signInWithGoogle() {
        setError(null);
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
        // If Supabase refused, show the reason instead of failing silently
        if (error) {
            setError(error.message);
        }
    }

    async function signInWithGitHub() {
        setError(null);
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "github",
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
        if (error) {
            setError(error.message);
        }
    }



    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">

            <RegisterForm></RegisterForm>
            <label>Have an account? Sign in {' '}
                <Link
                    href="/login"
                    className="underline"
                >
                    here
                </Link>
            </label>
            <button
                onClick={signInWithGoogle}
                className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-100"
            >
                Sign in with Google
            </button>
            <button
                onClick={signInWithGitHub}
                className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-100"
            >
                Sign in with GitHub
            </button>
        </main>
    );
}