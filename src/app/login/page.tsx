"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from 'next/link'
import LoginForm from "@/app/components/LoginForm";

// TODO: make this and register server pages
// TODO: Instant redirect to status or dashboard if logged in

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchUser() {
      const supabase = createClient()
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      if (user) { router.push('/status') }
    }
    fetchUser()
  }
  )




  // NOTE: this function and rounter are unused;
  // they are meant to be the method of redirect *if* using a button instead of a link
  async function returnToLanding() {
    router.push('/')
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
      <LoginForm></LoginForm>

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
      <label>Don&apos;t have an account? Register {''}
        <Link
          href="/register"
          className="underline"
        > here
        </Link>
      </label>

    </main>
  );
}