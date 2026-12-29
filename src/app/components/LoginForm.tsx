'use client';

import { useActionState } from "react";
import { loginAction, LoginState } from "@/actions";
import PasswordInput from "./PasswordInput";

// i might be able to export this as a proper jsx component

export default function LoginForm() {
    const initialState: LoginState = {};
    const [state, formAction, isPending] = useActionState(loginAction, initialState);
    return (
        <form action={formAction} className="bg-blue-950 p-2">
            <label className="text-4xl font-bold">Login</label><br />
            {state?.error && <p className="mt-4 text-red-300">{state.error}</p>}

            <label>Email</label><br />
            <input type="email" id="email" name="email" autoComplete="email" defaultValue={state?.email} required className="bg-white text-black p-1" /><br />

            <label>Password</label><br />
            <PasswordInput form_name="password" />

            <button
                className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
                type="submit"
                disabled={isPending}
            >
                {isPending ? 'Signing in...' : 'Sign In'}
            </button>
        </form>
    );
}