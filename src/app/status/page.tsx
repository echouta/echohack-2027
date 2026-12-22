import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

// TODO: disable access if not logged in & verified

export const instant = false

export default async function StatusPage() {
    const supabase = await createClient()

    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
        if (error) { console.log(error.message) }
        redirect('/login')
    }

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">

        </main>

    )
}