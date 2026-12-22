import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import ApplyHeader from "../components/ApplyHeader";
import ApplicationStatus from "../components/ApplicationStatus";
import NavButton from "../components/NavButton";

// TODO: disable access if not logged in & verified

export const instant = false

export default async function StatusPage() {
    await connection();
    const supabase = await createClient()

    const { data: { user }, error } = await supabase.auth.getUser()

    async function goToHackerApplication() {
        redirect("/apply")
    }

    if (error || !user) {
        if (error) { console.log(error.message) }
        redirect('/login')
    }


    return (
        <>
            <ApplyHeader></ApplyHeader>
            <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
                <label>Application Status</label>
                <ApplicationStatus></ApplicationStatus>
                <NavButton href="/apply" label="Apply"></NavButton>
            </main>
        </>


    )
}