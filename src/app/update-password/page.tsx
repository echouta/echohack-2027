import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";

/*
    - Create a form w/ a email & password entry; only one entry may be enabled at a time
    - Enable the email entry if not logged in, use the email form as the target email address
    - Disable the email entry if logged in to prevent random emails
    - Once email variable is provided, allow password entry and submission
*/

export default async function UpdatePasswordPage() {
    //await connection();
    const supabase = await createClient()


    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
            <form>

            </form>
        </main>

    )
}