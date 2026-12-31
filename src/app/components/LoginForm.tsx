'use client';

import { useActionState } from "react";
import { loginAction, LoginState, requestPasswordChange } from "@/actions";
import PasswordInput from "./PasswordInput";
import Link from "next/link";

// i might be able to export this as a proper jsx component

export default function LoginForm() {
    const initialState: LoginState = {};
    const [state, formAction, isPending] = useActionState(loginAction, initialState);
    return (
        <form action={formAction} className="bg-blue-950 p-2">
            <label className="text-4xl font-bold">Login</label><br />
            {state?.message && <p className="mt-4 text-red-300">{state.message}</p>}

            <label>Email</label><br />
            <input
                type="email"
                className="bg-white text-black p-1"
                id="email" name="email"
                autoComplete="email"
                aria-describedby="login-error"
                defaultValue={state?.email}
            />
            <div id="login-error" aria-live="polite" aria-atomic="true">
                {state.errors?.email && state.errors.email.map((error: string) => (
                    <p className="mt-2 text-sm text-red-500" key={error}>
                        {error}
                    </p>
                ))}
            </div>
            <br />

            <label>Password</label><br />
            <PasswordInput form_name="password" ariaDescribedBy="password-error" />
            <div id="password-error" aria-live="polite" aria-atomic="true">
                {state.errors?.password && state.errors.password.map((error: string) => (
                    <p className="mt-2 text-sm text-red-500" key={error}>
                        {error}
                    </p>
                ))}
            </div>

            <button
                className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
                type="submit"
                disabled={isPending}
            >
                {isPending ? 'Signing in...' : 'Sign In'}
            </button><br />
            <Link href="/update-password">Forgot password?</Link>
        </form>
    );
}