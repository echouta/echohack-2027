import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import ApplicationForm from "../components/ApplicationForm";
import ApplyHeader from "../components/ApplyHeader";
import NavButton from "../components/NavButton";

// TODO: disable access if not logged in & verified

export const instant = false

export default async function ApplicationPage() {

    await connection();
    const supabase = await createClient()

    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
        if (error) { console.log(error.message) }
        redirect('/login')
    }
    // redirects if user already has a hack app
    // also should be covered in status page, where there will be an message communicating this
    const { data, error: funcError } = await supabase.rpc("check_previous_hack_apps")
    if (data == true) { // NOTE: if any error is thrown then a redirect can be forced for security, potentially
        redirect('/status')
    }

    return (
        <>
            <ApplyHeader></ApplyHeader>
            <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
                <NavButton href="/status" label="Return to status page"></NavButton>
                <ApplicationForm></ApplicationForm>
            </main>
        </>


    )
}