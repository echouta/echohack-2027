"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function returnToLanding() {
    router.push('/')
  }

  async function goToRegister() {
    router.push('/register')
  }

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


  async function signInWithEmail() {
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: 'valid.email@supabase.io',
      password: 'example-password',
    })
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
      <label className="text-4xl font-bold">Login</label><br />
      <form className="bg-blue-950 p-2">

        <label>Email</label><br />
        <input type="email" id="email" name="email" className="bg-white text-black p-1" /><br />

        <label>Password</label><br />
        <input type="password" className="bg-white text-black p-1" /><br />

        <button
          className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
        >
          Sign In
        </button>
      </form>

      <button
        onClick={signInWithGoogle}
        className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-100"
      >
        Sign in with Google
      </button>
      {error && <p className="mt-4 text-red-300">{error}</p>}
      <label>Don&apos;t have an account?</label>
      <button
        onClick={goToRegister}
        className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-100"
      >
        Register here
      </button>

    </main>
  );
}