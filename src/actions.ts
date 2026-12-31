'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server';
import z, { validate } from 'zod';
import { treeifyError } from 'zod'; // undeprecates flatten()

export type LoginState = {
    email?: string;
    error?: string;
    errors?: { // zod testing
        email?: string[];
        password?: string[];
    }
    message?: string | null; // more zod
}

export type RegisterState = {
    email?: string;
    errors?: {
        email?: string[];
        password?: string[];
        confirm_password?: string[];
    }
    message?: string | null
}

export type RequestPasswordChangeState = {
    email?: string;
    errors?: {
        email?: string[];
    }
    message?: string | null
}

export type PasswordChangeState = {
    errors?: {
        password?: string[];
        confirm_password?: string[];
    }
    message?: string | null
}

export type ApplicationState = {
    error?: string;
    first_name?: string;
    last_name?: string;
    phone_number?: string;
    age?: number;
    school?: string;
    school_other?: string;
    major?: string;
    major_other?: string;
    grad_year?: string;
    level_of_study?: string;
    country?: string;
    gender?: string;
    gender_other?: string;
    race?: string[] | FormDataEntryValue[];
    race_other?: string;
    hackathons_attended?: string;
    resume?: string | File; // verify this
    additional_links?: string;
    additional_info?: string;
    dietary_restrictions?: string;
    shirt_size?: string;
    allergies?: string;
    anticipation?: string;
    conduct_agreement?: boolean;
    publication_permission?: boolean;
    application_share_consent?: boolean;
    eligibility_confirmation?: boolean;
    comms_consent?: boolean;
}

export async function loginAction(prevState: LoginState, formData: FormData): Promise<LoginState> {

    const FormSchema = z.object({
        email: z.email({
            error: "Email field is required.",
            abort: true
        }).trim().min(1, "Email field is required."),
        password: z.string({
            error: "password error"
        }).trim().min(1, "Password is required")
    })

    const validatedFields = FormSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password")
    })
    if (!validatedFields.success) {
        return {
            email: formData.get("email")?.toString().trim(),
            errors: validatedFields.error.flatten().fieldErrors, //NOTE: address deprecation
            message: "Missing fields"
        }
    }

    const email = validatedFields.data.email
    const password = validatedFields.data.password
    const supabase = await createClient();

    const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (authError) {
        console.log(authError)
        if (authError?.code === 'email_not_confirmed') {
            // Resend email
            await supabase.auth.resend({
                type: 'signup',
                email,
            })
            return {
                message: "The email linked to this account has not been verified. Please check your inbox.",
                email
            };
        }
        else if (authError?.code === 'invalid_credentials') {
            return {
                message: "Incorrect username or password.",
                email
            };
        }
        return { error: authError.message, email };
    }

    redirect('/status')
}

export async function registerAction(prevState: RegisterState, formData: FormData): Promise<RegisterState> {
    const specialChars = new RegExp("[/!#$%&()*+,.:;<=>?@[\\\\\\]^_`{|}~'\"-]")
    const FormSchema = z.object({
        email: z.email({
            error: "Email field is required.",
            abort: true
        }).trim().min(1, { error: "Email field is required.", abort: true }),
        password: z.string({
            error: "password error"
        }).trim()
            .min(8, { error: "Password must be at least 8 characters.", abort: true })
            .max(32, { error: "Password must be at most 32 characters.", abort: true })
            .regex(/[a-z]/, { error: "Password must contain at least one lowercase character.", abort: true })
            .regex(/[A-Z]/, { error: "Password must contain at least one uppercase character.", abort: true })
            .regex(/[\d]/, { error: "Password must contain at least one numeric character (0-9).", abort: true })
            .regex(specialChars, { error: "Password must contain at least one special character. (e.g. # & *)", abort: true }),
        confirmPassword: z.string({
            error: "password error"
        }).trim().min(1, { error: "Confirm password field is required", abort: true })
    }).refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
        when(payload) {
            return z.object({
                password: z.string(),
                confirmPassword: z.string(),
            }).safeParse(payload.value).success
        }
    })

    const validatedFields = FormSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password"),
        confirmPassword: formData.get("confirm_password")
    })
    if (!validatedFields.success) {
        return {
            email: formData.get("email")?.toString().trim(),
            errors: validatedFields.error.flatten().fieldErrors, //NOTE: address deprecation
            message: "Registry failed.",
        }
    }


    const email = validatedFields.data.email
    const password = validatedFields.data.password
    const confirmPassword = validatedFields.data.confirmPassword
    //if (true) { return { error: "password valid", email } } //test

    // TODO: Redirect to some "check your email" page 
    // (ideally provide some "account activation link")
    const supabase = await createClient();
    const origin = (await headers()).get('origin');

    const { error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
            emailRedirectTo: `${origin}/auth/callback`,
        },
    });

    if (authError) {
        return {
            message: authError.message,
            email
        };
    }

    redirect('/email-registered'); // throws, so no return needed
}

export async function logoutAction() {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut({ scope: 'local' })
    redirect('/login')
}

export async function requestPasswordChange(prevState: RequestPasswordChangeState, formData: FormData): Promise<RequestPasswordChangeState> {
    const FormSchema = z.object({
        email: z.email({
            error: "Email field is required.",
            abort: true
        }).trim().min(1, { error: "Email field is required.", abort: true })
    })

    const validatedFields = FormSchema.safeParse({
        email: formData.get("email"),
    })
    if (!validatedFields.success) {
        return {
            email: formData.get("email")?.toString().trim(),
            errors: validatedFields.error.flatten().fieldErrors, //NOTE: address deprecation
            message: "",
        }
    }
    const email = validatedFields.data.email
    const supabase = await createClient()
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        //redirectTo: `${window.location.origin}/update-password`,
    })
    if (error) {
        return {
            email: email,
            message: error.message
        }
    }
    return {
        message: "An email for resetting the password linked to this account has been sent."
    }
}

export async function changePassword(prevState: PasswordChangeState, formData: FormData): Promise<PasswordChangeState> {
    const specialChars = new RegExp("[/!#$%&()*+,.:;<=>?@[\\\\\\]^_`{|}~'\"-]")
    const FormSchema = z.object({
        password: z.string({
            error: "password error"
        }).trim()
            .min(8, { error: "Password must be at least 8 characters.", abort: true })
            .max(32, { error: "Password must be at most 32 characters.", abort: true })
            .regex(/[a-z]/, { error: "Password must contain at least one lowercase character.", abort: true })
            .regex(/[A-Z]/, { error: "Password must contain at least one uppercase character.", abort: true })
            .regex(/[\d]/, { error: "Password must contain at least one numeric character (0-9).", abort: true })
            .regex(specialChars, { error: "Password must contain at least one special character. (e.g. # & *)", abort: true }),
        confirmPassword: z.string({
            error: "password error"
        }).trim().min(1, { error: "Confirm password field is required", abort: true })
    }).refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
        when(payload) {
            return z.object({
                password: z.string(),
                confirmPassword: z.string(),
            }).safeParse(payload.value).success
        }
    })

    const validatedFields = FormSchema.safeParse({
        password: formData.get("password"),
        confirmPassword: formData.get("confirm_password")
    })
    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors, //NOTE: address deprecation
            message: "Password failed.",
        }
    }
    const password = validatedFields.data.password
    const supabase = await createClient()
    const { data, error } = await supabase.auth.updateUser({ password: password })
    if (error) {
        return {
            message: error.message
        }
    }
    redirect("/login")
}

export async function applyAction(prevState: ApplicationState, formData: FormData): Promise<ApplicationState> {
    function returnFormData(message: string) {
        return {
            error: message,
            first_name: first_name,
            last_name: last_name,
            phone_number: phone_number,
            age: age,
            school: school,
            school_other: school_other,
            major: major,
            major_other: major_other,
            grad_year: grad_year,
            level_of_study: level_of_study,
            country: country,
            gender: gender,
            gender_other: gender_other,
            race: race,
            race_other: race_other,
            hackathons_attended: hackathons_attended,
            resume: resume, // verify this
            additional_links: additional_links,
            additional_info: additional_info,
            dietary_restrictions: dietary_restrictions,
            shirt_size: shirt_size,
            allergies: allergies,
            anticipation: anticipation,
            publication_permission: publication_permission,
            application_share_consent: application_share_consent,
            eligibility_confirmation: eligibility_confirmation,
            conduct_agreement: conduct_agreeement,
            comms_consent: comms_consent,
        }
    }


    function normalizeName(str: string): string {
        // capitalize first letter, force all other letters to lowercase
        if (!str) { return str }
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }


    const first_name = normalizeName(formData.get("first_name")?.toString().trim() ?? "");
    const last_name = normalizeName(formData.get("last_name")?.toString().trim() ?? "");
    const age = Number(formData.get("age"))
    const phone_number = formData.get("phone_number")?.toString().trim() ?? "";
    const school = formData.get("school")?.toString().trim() ?? "";
    const school_other = formData.get("school_other")?.toString().trim() ?? "";
    const major = formData.get("major")?.toString().trim() ?? "";
    const major_other = formData.get("major_other")?.toString().trim() ?? "";
    const grad_year = formData.get("grad_year")?.toString().trim() ?? "";
    const level_of_study = formData.get("level_of_study")?.toString().trim() ?? "";
    const country = formData.get("country")?.toString().trim() ?? "";
    const gender = formData.get("gender")?.toString().trim() ?? "";
    const gender_other = formData.get("gender_other")?.toString().trim() ?? "";
    const race = formData.getAll("race").map(String); // checkboxes
    const race_other = formData.get("race_other")?.toString().trim() ?? "";
    const hackathons_attended = formData.get("hackathons_attended")?.toString().trim() ?? "";
    const resume = formData.get('resume') as File; //file input, tbd
    const additional_links = formData.get("additional_links")?.toString().trim() ?? ""; // optional
    const additional_info = formData.get("additional_info")?.toString().trim() ?? ""; // optional
    const anticipation = formData.get("anticipation")?.toString().trim() ?? "";
    const shirt_size = formData.get("shirt_size")?.toString().trim() ?? "";
    const dietary_restrictions = formData.get("dietary_restrictions")?.toString().trim() ?? ""; // Assume None
    const allergies = formData.get("allergies")?.toString().trim() ?? ""; // optional
    // checkboxes
    const publication_permission = formData.get('publication_permission') === 'on';
    const conduct_agreeement = formData.get('conduct_agreement') === 'on';
    const application_share_consent = formData.get('application_share_consent') === 'on';
    const eligibility_confirmation = formData.get('eligibility_confirmation') === 'on';
    const comms_consent = formData.get('comm_consent') === 'on';

    // NOTE: if race is empty, assume "Prefer not to answer"
    // optional: add null and other data verification checks

    // test fake error
    if (anticipation === "debug") { return returnFormData("error: debug test") }

    const supabase = await createClient()

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser();
    if (authError || !user) {
        redirect("/login")
        //throw new Error("Unauthorized: You must be logged in.");
    }
    const user_id = user.id
    // file operation
    let filePath: string = "" // sure hope using let doesn't lead to anything down the line
    if (resume && resume.size !== 0) {
        const fileExt = resume.name.split('.').pop()
        filePath = `${user_id}/${Date.now()}.${fileExt}`
        const { error: uploadError } = await supabase.storage
            .from('resume_files')
            .upload(filePath, resume)
        if (uploadError) {
            return returnFormData(uploadError.message)
        }
        // skipping public url since bucket should be private
        // push data
    }

    const { data, error } = await supabase
        .from('hacker_applications')
        .insert([{
            user_id: user_id,
            first_name: first_name,
            last_name: last_name,
            phone_number: phone_number,
            age: age,
            school: school,
            school_other: school_other,
            major: major,
            major_other: major_other,
            grad_year: grad_year,
            level_of_study: level_of_study,
            country: country,
            gender: gender,
            gender_other: gender_other,
            race: race,
            race_other: race_other,
            hackathons_attended: hackathons_attended,
            resume: filePath,
            additional_links: additional_links,
            additional_info: additional_info,
            dietary_restrictions: dietary_restrictions,
            shirt_size: shirt_size,
            allergies: allergies,
            anticipation: anticipation,
            comms_consent: comms_consent
        }])
    if (error) {
        console.error("error inserting row:", error.message)
        return returnFormData(error.message)
    }
    redirect("/status")
}

export async function loggedInRedirect() {
    /*
        TODO: Finish this
        This function is meant for logged-in users to be redirected to either the dashboard or the status page
        depending on if they've been accepted into a role or what kind of application they have.
        If they've been accepted to a role, then they will be redirected to their respective dashboard.
        If they've not been accepted to a role & they have one or more applications, then the priority is as follows:
            - Mentor, Volunteer, Hacker
    */
    const supabase = await createClient()
    // NOTE: Date.now() pre-render problem (again)
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (user) {
        redirect('/status')
    }
    //else if (authError) { console.log(authError) }
}