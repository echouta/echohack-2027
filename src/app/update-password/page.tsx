"use client";

/*
    This page is used for the link in the email used to reset a user's password.
    This is not to be confused for /password-reset.
*/

import { useActionState } from "react";
import { changePassword, PasswordChangeState } from "@/actions";
import PasswordInput from "../components/PasswordInput";

export default function UpdatePasswordPage() {
    const initialState: PasswordChangeState = {};
    const [state, formAction, isPending] = useActionState(changePassword, initialState);

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
            <form action={formAction} className="bg-blue-950 p-2">
                <label className="text-4xl">Update Password</label> <br />
                <label>Please enter your new password below.</label> <br />
                <label>Password</label><br />
                <PasswordInput form_name="password" ariaDescribedBy="password-error" />
                <div id="password-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.password && state.errors.password.map((error: string) => (
                        <p className="mt-2 text-sm text-red-500" key={error}>
                            {error}
                        </p>
                    ))}
                </div><br />

                <label>Confirm Password</label><br />
                <PasswordInput form_name="confirm_password" ariaDescribedBy="c-password-error" />
                <div id="c-password-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.confirm_password && state.errors.confirm_password.map((error: string) => (
                        <p className="mt-2 text-sm text-red-500" key={error}>
                            {error}
                        </p>
                    ))}
                </div><br />

                <button
                    type="submit"
                    className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
                    disabled={isPending}
                >
                    {isPending ? 'Resetting Password...' : 'Reset Password'}
                </button>
            </form>
        </main>

    )
}