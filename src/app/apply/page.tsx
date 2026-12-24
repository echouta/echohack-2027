import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import ApplicationForm from "../components/ApplicationForm";
import ApplyHeader from "../components/ApplyHeader";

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
    if (!user.email_confirmed_at) {
        redirect('/status')
    }

    return (
        <>
            <ApplyHeader></ApplyHeader>
            <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
                <ApplicationForm></ApplicationForm>
            </main>
        </>


    )
}