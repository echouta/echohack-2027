import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import ApplyHeader from "../components/ApplyHeader";
import ApplicationStatus from "../components/ApplicationStatus";
import NavButton from "../components/NavButton";
import { SupabaseClient } from "@supabase/supabase-js";

export const instant = false

async function checkPrevHackApps(supabase: SupabaseClient): Promise<boolean> {
    const { data, error: funcError } = await supabase.rpc("check_previous_hack_apps")
    return Boolean(data)
}

export default async function StatusPage() {
    await connection();
    const supabase = await createClient()

    const { data: { user }, error } = await supabase.auth.getUser()
    const prevHackApp = await checkPrevHackApps(supabase)


    if (error || !user) {
        if (error) { console.log(error.message) }
        redirect('/login')
    }



    return (
        <>
            <ApplyHeader></ApplyHeader>
            <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
                <ApplicationStatus></ApplicationStatus>
                <NavButton href="/apply" label="Apply" pendingLabel="Loading..." disabled={prevHackApp} hidden={prevHackApp}></NavButton>
            </main>
        </>


    )
}