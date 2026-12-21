'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server';

export type LoginState = {
    error?: string;
    email?: string;
}

export type ApplicationState = {
    error?: string;

}

export async function loginAction(prevState: LoginState, formData: FormData): Promise<LoginState> {
    const email = formData.get("email")?.toString().trim() ?? "";
    const password = formData.get("password")?.toString() ?? "";

    if (!email) {
        return {
            error: "Email is required",
            email
        }
    }
    if (!password.trim()) {
        return {
            error: "Password is required",
            email
        }
    }

    const supabase = await createClient();

    const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (authError) {
        return { error: authError.message, email };
    }

    redirect('/dashboard')
}

export async function registerAction(prevState: LoginState, formData: FormData) {

    const email = formData.get("email")?.toString().trim() ?? "";
    const password = formData.get("password")?.toString() ?? "";
    const confirmPassword = formData.get("confirm_password")?.toString() ?? "";

    if (!email) {
        return {
            error: "Email is required",
            email
        }
    }
    if (!password.trim()) {
        return {
            error: "Password is required",
            email
        }
    }
    if (password !== confirmPassword) {
        return {
            error: "Password must be the same as confirm password",
            email
        }
    }
    // TODO: Password standardization (8-32 chars, etc.)
    // TODO: Email confirmation

    const supabase = await createClient();
    const origin = (await headers()).get('origin');

    const { error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
            emailRedirectTo: `${origin}/auth/callback`,
        },
    });

    if (authError) {
        return { error: authError.message, email };
    }

    redirect('/dashboard'); // throws, so no return needed
}

export async function applyAction(prevState: ApplicationState, formData: FormData): Promise<ApplicationState> {
    redirect("/")
}