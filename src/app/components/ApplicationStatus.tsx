import { createClient } from "@/lib/supabase/server"
import { connection } from "next/server";

export default async function ApplicationStatus() {
    await connection();
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        console.log("auth error")
        return null
    }

    /*
    const { data: { check }, error: funcError } = await supabase.rpc("check_previous_hack_apps")
    if (funcError) {
        console.log("func error")
        return (
            <span>{funcError.message}</span>
        )
    }
    else if (check != true) {
        console.log("no app found", check)
        return (
            <>

            </>
        )
    }
    */

    const { data, error } = await supabase
        .from('hacker_applications')
        .select('*')
        .eq('user_id', user.id)
        .single();
    if (error) {
        return (
            <span>{error.message}</span>
        )
    }
    console.log(data)

    return (
        <>
            <label>Application Status</label>
        </>
    )
}