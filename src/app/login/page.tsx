import { loggedInRedirect } from "@/actions";
import Link from 'next/link'
import LoginForm from "@/app/components/LoginForm";
import GithubAuthButton from "../components/GithubAuthButton";
import GoogleAuthButton from "../components/GoogleAuthButton";


// TODO: make this and register server pages
// TODO: Instant redirect to status or dashboard if logged in
//  - In addition, make a special server action to choose between status & dashboard
/*
  TODO: Use query strings for hackers, mentors, and volunteers
  Don't worry too much about admins; those will be predetermined by us organizers
  If there is no query string then do not fear
*/

export const instant = false // allow blocking route

export default async function LoginPage() {
  await loggedInRedirect()

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
      <LoginForm></LoginForm>
      <GithubAuthButton />
      <GoogleAuthButton />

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