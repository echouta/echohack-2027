"use client";

/*
    This page is used for the link in /login for users to reset their forgotten passwords.
    This is not to be confused for /update-password.
    In the future, there may be a way for logged-in users to reset their password.
*/

import { useActionState } from "react";
import { requestPasswordChange, RequestPasswordChangeState } from "@/actions";

export default function PasswordReset() {
    const initialState: RequestPasswordChangeState = {};
    const [state, formAction, isPending] = useActionState(requestPasswordChange, initialState);
    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
            <form action={formAction} className="bg-blue-950 p-2">
                <label className="text-4xl">Password Reset</label> <br />
                <label>If you used an email & password to make an account, enter your email address to recieve a link to reset your password.</label> <br />
                <input
                    type="email"
                    className="bg-white text-black p-1"
                    id="email" name="email"
                    autoComplete="email"
                    aria-describedby="email-error"
                    defaultValue={state?.email}
                />
                <div id="email-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.email && state.errors.email.map((error: string) => (
                        <p className="mt-2 text-sm text-red-500" key={error}>
                            {error}
                        </p>
                    ))}
                </div>
                <br />
                <button
                    className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
                    type="submit"
                    disabled={isPending}
                >
                    {isPending ? 'Sending email...' : 'Send email'}
                </button> <br />
                <label>{state?.message}</label> <br />
            </form>
        </main>

    )
}