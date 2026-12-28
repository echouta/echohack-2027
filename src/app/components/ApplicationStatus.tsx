import { createClient } from "@/lib/supabase/server"
import { ST } from "next/dist/shared/lib/utils";
import { connection } from "next/server";

/*
    TODO: Expand this to target any user (w/ respect to RLS policies)
    This could be used as a way for admins to review applications, given there are multiple instances of this component.
*/

interface StatusProps {
    name_label: string;
    data_label: string;
}

function StatusInfo({ name_label, data_label }: StatusProps) {
    return (
        <div>
            <label className="font-bold">{name_label}</label> <br />
            <label className="">{data_label}</label>
        </div>
    )
}

export default async function ApplicationStatus() {
    await connection();
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        console.log("auth error")
        return null
    }

    const { data, error } = await supabase
        .from('hacker_applications')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();
    if (error) {
        // NOTE: I have no clue if users should access the /apply page if there's an error
        return (
            <span>{error.message}</span>
        )
    }
    else if (data == null) {
        // NOTE: This could show absolutely nothing since there's no application, or something else can show
        return (
            <>
                <label></label>
            </>
        )
    }
    console.log(data)

    return (
        <>
            <label className="text-2xl">Application Status</label>
            <StatusInfo name_label="Name" data_label={data.first_name + " " + data.last_name} />
            <StatusInfo name_label="Age" data_label={data.age} />
            <StatusInfo name_label="Phone Number" data_label={data.phone_number} />
            <StatusInfo name_label="School" data_label={data.school} />
            <StatusInfo name_label="Major" data_label={data.major} />
            <StatusInfo name_label="Graduation Year" data_label={data.grad_year} />
            <StatusInfo name_label="Level of Study" data_label={data.level_of_study} />
            <StatusInfo name_label="Country" data_label={data.country} />
            <StatusInfo name_label="Gender" data_label={data.gender} />
            <StatusInfo name_label="Race" data_label="racehere" />
            <StatusInfo name_label="Hackathons Attended" data_label={data.hackathons_attended} />
            <StatusInfo name_label="Resume" data_label="resumehere" />
            <StatusInfo name_label="Additional Links" data_label={data.additional_links} />
            <StatusInfo name_label="Additional Info" data_label={data.additional_info} />
            <StatusInfo name_label="anticipationhere" data_label={data.anticipation} />
            <StatusInfo name_label="Dietary Restrictions" data_label={data.dietary_restrictions} />
            <StatusInfo name_label="Allergies" data_label={data.allergies} />
            <StatusInfo name_label="Shirt Size" data_label={data.shirt_size} />

        </>
    )
}