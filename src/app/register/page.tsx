import RegisterForm from "@/app/components/RegisterForm"
import Link from 'next/link'
import GithubAuthButton from "../components/GithubAuthButton";
import GoogleAuthButton from "../components/GoogleAuthButton";
import { loggedInRedirect } from "@/actions";

export const instant = false

export default async function RegisterPage() {
    await loggedInRedirect()
    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">

            <RegisterForm></RegisterForm>
            <label>Have an account? Sign in {' '}
                <Link
                    href="/login"
                    className="underline"
                >
                    here
                </Link>
            </label>
            <GithubAuthButton />
            <GoogleAuthButton />
        </main>
    );
}