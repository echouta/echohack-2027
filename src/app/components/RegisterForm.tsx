'use client';

import { useActionState } from "react";
import { registerAction, LoginState } from "@/actions";
import PasswordInput from "./PasswordInput";

export default function RegisterForm() {
    const initialState: LoginState = {};
    const [state, formAction, isPending] = useActionState(registerAction, initialState);
    return (
        <form className="bg-blue-950 p-2" action={formAction}>
            <label className="text-4xl font-bold">Register</label><br />
            {state?.error && <p className="mt-4 text-red-300">{state.error}</p>}
            <label>Email</label><br />
            <input required type="email" name="email" className="bg-white text-black p-1" defaultValue={state.email} maxLength={254} /><br />

            <label>Password</label><br />
            <PasswordInput form_name="password" /><br />

            <label>Confirm Password</label><br />
            <PasswordInput form_name="confirm_password" /><br />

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