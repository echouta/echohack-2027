import { redirect } from 'next/navigation'
import NavButton from '../components/NavButton'
/*
    This page is what the user sees after successfully registering an account.
    This is not to be confused with /register
*/

export default function RegisterEmailPage() {

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
            <label>Please check your email to verify your account.</label>
            <NavButton href="/login" label='Return to Login'></NavButton>
        </main>
    )
}