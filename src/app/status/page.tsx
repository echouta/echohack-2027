import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import ApplyHeader from "../components/ApplyHeader";
import ApplicationStatus from "../components/ApplicationStatus";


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
                <button
                    id="form-button"
                    className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
                    onClick={goToHackerApplication}
                > Apply</button>
                <button
                    id="dashboard-button"
                    className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100 hidden"
                > Go to Dashboard</button>
            </main>
        </>


    )
}