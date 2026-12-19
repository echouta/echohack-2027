"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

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

    async function registerSubmit(formData: FormData) {
        setError(null);
        const supabase = createClient();

        const email = formData.get("email")?.toString().trim() ?? "";
        const password = formData.get("password")?.toString() ?? "";
        const confirmPassword = formData.get("confirm_password")?.toString() ?? "";

        if (!email) {
            setError("Email is required");
            return;
        }
        if (!password.trim()) {
            setError("Password is required");
            return;
        }
        if (password !== confirmPassword) {
            setError("Password must be the same as confirm password");
            return;
        }
        // TODO: Email confirmation

        const { error } = await supabase.auth.signUp({
            email, password,
            options: {
                emailRedirectTo: `${origin}/dashboard`,
            },
        });
        if (error) {
            setError(error.message);
        }
    }

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
            <label className="text-4xl font-bold">Register</label><br />
            <form className="bg-blue-950 p-2" action={registerSubmit}>

                <label>Email</label><br />
                <input required type="email" name="email" className="bg-white text-black p-1" /><br />

                <label>Password</label><br />
                <input required type="password" name="password" className="bg-white text-black p-1" /><br />

                <label>Confirm Password</label><br />
                <input required type="password" name="confirm_password" className="bg-white text-black p-1" /><br />

                <label>Password must be at least 8 characters and include uppercase, lowercase, and a number.</label><br />
                <button
                    className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
                >
                    Create Account
                </button>

            </form>
            <button
                type="submit"
                className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
            >
                Register
            </button>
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
            {error && <p className="mt-4 text-red-300">{error}</p>}
        </main>
    );
}