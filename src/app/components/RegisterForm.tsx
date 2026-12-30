'use client';

import { useActionState } from "react";
import { registerAction, RegisterState } from "@/actions";
import PasswordInput from "./PasswordInput";

export default function RegisterForm() {
    const initialState: RegisterState = {};
    const [state, formAction, isPending] = useActionState(registerAction, initialState);
    return (
        <form className="bg-blue-950 p-2" action={formAction}>
            <label className="text-4xl font-bold">Register</label><br />
            {state?.message && <p className="mt-4 text-red-300">{state.message}</p>}
            <label>Email</label><br />
            <input type="email" name="email" className="bg-white text-black p-1" aria-describedby="email-error" defaultValue={state?.email} maxLength={254} /><br />
            <div id="email-error" aria-live="polite" aria-atomic="true">
                {state.errors?.email && state.errors.email.map((error: string) => (
                    <p className="mt-2 text-sm text-red-500" key={error}>
                        {error}
                    </p>
                ))}
            </div><br />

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


            <div id="passwordCheck">
                <label>Password must:</label><br />
                <li>Be 8-32 characters</li>
                <li>Include a lowercase character</li>
                <li>Include an uppercase character</li>
                <li>Include a number</li>
                <li>Include a special character</li>
            </div>

            <button
                type="submit"
                className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
                disabled={isPending}
            >
                {isPending ? 'Creating Account...' : 'Create Account'}
            </button>
        </form>
    )
}