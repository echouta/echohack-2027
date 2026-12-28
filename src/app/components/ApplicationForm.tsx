'use client';
// 
import { useState, useActionState, ChangeEvent, useRef } from "react";
import { ApplicationState, applyAction } from "@/actions";
import CSVOptions from "./CSVOptions";
import Link from "next/link";

export default function ApplicationForm() {
    const initialState: ApplicationState = {};
    const [state, formAction, isPending] = useActionState(applyAction, initialState)
    // TODO: If state has error, scroll up to the top

    // age number select state
    const [age, setAge] = useState<number | "">("");
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setAge(val === "" ? "" : Number(val));
    };

    // resume file state
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [fileName, setFileName] = useState<string>("No file chosen");
    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        // TODO: reset this to no file chosen upon server failure
        // NOTE: file metadata cannot be stored on client unfortunately
        setFileName(file ? file.name : "No file chosen");
    };

    return (
        <form action={formAction} className="bg-blue-950 p-2">

            <label className="text-4xl font-bold">ECHOHack Hacker Application</label><br />
            <label> All fields are required unless marked as (Optional).</label>
            {state?.error && <p className="mt-4 text-red-300">{state.error}</p>}

            <div id="names" className="grid grid-cols-2" >
                <div>
                    <label>First Name</label><br />
                    <input type='text' name="first_name" className="bg-white text-black p-1" defaultValue={state?.first_name} maxLength={50} required /><br />
                </div>

                <div>
                    <label>Last Name</label><br />
                    <input type='text' name="last_name" className="bg-white text-black p-1" defaultValue={state?.last_name} maxLength={50} required /><br />
                </div>


            </div>


            <label>Age</label><br />
            <input type='number' name="age" className="bg-white text-black p-1" id="age" min="1" max="100" step="1" value={age ?? ''} onChange={handleChange} required /><br />

            <label>Phone Number</label><br />
            <input type='tel' name="phone_number" className="bg-white text-black p-1" autoComplete="tel" defaultValue={state?.phone_number} maxLength={20} required /><br />

            <label>School</label><br />
            <CSVOptions select_name="school" file="data/schools.csv" default_val={state?.school ?? ""} value_key={state?.school}></CSVOptions> <br />

            <div>
                <label>If you chose &quot;Other&quot;, please specify your school (optional).</label><br />
                <input type='text' id="school_other" name="school_other" className="bg-white text-black p-1" defaultValue={state?.school_other} minLength={3} maxLength={50} /><br />
            </div>

            <label>Major</label><br />
            <CSVOptions select_name="major" file="data/majors.csv" default_val={state?.major ?? ""} value_key={state?.major}></CSVOptions> <br />

            <div>
                <label>If you chose &quot;Other&quot;, please specify your major (optional).</label><br />
                <input type='text' id="major_other" name="major_other" className="bg-white text-black p-1" defaultValue={state?.major_other} minLength={3} maxLength={50} /><br />
            </div>

            <label>Anticipated Graduation Year</label><br />
            <select name="grad_year" className="bg-white text-black p-1" defaultValue={state?.grad_year ?? ""} key={state?.grad_year} required>
                <option value="" disabled>Select an option...</option>
                <option value="2027">2027</option>
                <option value="2028">2028</option>
                <option value="2029">2029</option>
                <option value="2030">2030</option>
                <option value="2031">2031</option>
            </select> <br />

            <label>Current Level of Study</label><br />
            <CSVOptions select_name="level_of_study" file="data/levels_of_study.csv" default_val={state?.level_of_study ?? ""} value_key={state?.level_of_study}></CSVOptions> <br />

            <label>Country of Residence</label><br />
            <CSVOptions select_name="country" file="data/countries.csv" default_val={state?.country ?? ""} value_key={state?.country} ></CSVOptions> <br />

            <label>Gender</label><br />
            <select name="gender" id="gender" className="bg-white text-black p-1" defaultValue={state?.gender ?? ""} key={state?.gender}>
                <option value="" disabled>Select an option...</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non-binary">Non-binary</option>
                <option value="Prefer not to answer">Prefer not to answer</option>
                <option value="Other">Prefer to self-describe</option>
            </select> <br />

            <div>
                <label>If you chose &quot;Prefer to self-describe&quot;, please elaborate. (Optional)</label><br />
                <input type='text' id="gender_other" name="gender_other" className="bg-white text-black p-1" defaultValue={state?.gender_other} minLength={3} maxLength={50} /><br />
            </div>


            <label>Race</label><br />
            <div id="race_checkbox">
                <input type="checkbox" name="race" value="American Indian or Alaskan Native" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>American Indian or Alaskan Native</label><br />
                <input type="checkbox" name="race" value="Asian (East Asia)" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>Asian (East Asia)</label><br />
                <input type="checkbox" name="race" value="Asian (Southeast Asia)" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>Asian (Southeast Asia)</label><br />
                <input type="checkbox" name="race" value="Asian (Indian Subcontinent)" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>Asian (Indian Subcontinent)</label><br />
                <input type="checkbox" name="race" value="Asian (Other)" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>Asian (Other)</label><br />
                <input type="checkbox" name="race" value="Black or African-American" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>Black or African-American</label><br />
                <input type="checkbox" name="race" value="Middle Eastern or North African" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>Middle Eastern or North African</label><br />
                <input type="checkbox" name="race" value="Hispanic or Latino" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>Hispanic or Latino</label><br />
                <input type="checkbox" name="race" value="White" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>White</label><br />
                <input type="checkbox" name="race" value="Prefer not to answer" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>Prefer not to answer</label><br />
                <input type="checkbox" name="race" value="Prefer to self-describe" defaultChecked={state?.race?.includes("American Indian or Alaskan Native")}></input> <label>Prefer to self-describe</label><br />
            </div>

            <div>
                <label>If you chose &quot;Prefer to self-describe&quot;, please elaborate. (Optional)</label> <br />
                <input type='text' id="race_other" name="race_other" className="bg-white text-black p-1" defaultValue={state?.race_other} minLength={3} maxLength={50} /><br />
            </div>


            <label>Number of Hackathons Attended</label><br />
            <select name="hackathons_attended" className="bg-white text-black p-1" defaultValue={state?.hackathons_attended ?? ""} key={state?.hackathons_attended} required>
                <option value="" disabled>Select an option...</option>
                <option value="First time">First time</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6+">6+</option>
            </select> <br />

            <div>
                <label>Resume</label><br />
                <input type="file" id="file-upload" name="resume" className="sr-only" ref={fileInputRef} onChange={handleFileChange} accept=".pdf" required></input>
                <button type="button" className="cursor-pointer inline-block rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100 transition"
                    onClick={() => fileInputRef.current?.click()}>Choose File</button>
                <span>{fileName}</span><br />
                <label>PDF only, 4 MB max</label><br />
                <label>Companies will use this resume to offer interviews for internships and full-time positions.</label><br />
            </div>


            <label>Additional Links (Optional)</label><br />
            <input type='text' name="additional_links" className="bg-white text-black p-1" placeholder="ex. GitHub, LinkedIn, Devpost, personal website, etc." defaultValue={state?.additional_links} maxLength={250} /><br />

            <label>Anything else you want us to know? (Optional)</label><br />
            <textarea name="additional_info" className="bg-white text-black p-1" placeholder="Max 500 characters." defaultValue={state?.additional_info} maxLength={500}></textarea> <br />

            <label>ECHOHack cares greatly about the experience of our hackers. In a few words, what do you hope most to gain out of this event? (Optional)</label><br />
            <textarea name="anticipation" className="bg-white text-black p-1" placeholder="Max 250 characters." defaultValue={state?.anticipation} maxLength={250}></textarea> <br />

            <label>T-Shirt Size</label><br />
            <select name="shirt_size" className="bg-white text-black p-1" defaultValue={state?.shirt_size ?? ""} key={state?.shirt_size} required>
                <option value="" disabled>Select an option...</option>
                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
            </select> <br />

            <label>Dietary Restrictions</label><br />
            <select name="dietary_restrictions" className="bg-white text-black p-1" defaultValue={state?.dietary_restrictions ?? ""} key={state?.dietary_restrictions} required>
                <option value="" disabled>Select an option...</option>
                <option value="None">None</option>
                <option value="Vegetarian">Vegeterian</option>
                <option value="Vegan">Vegan</option>
                <option value="Celiac Disease">Celiac Disease</option>
                <option value="Kosher">Kosher</option>
                <option value="Halal">Halal</option>
            </select> <br />

            <label>Food Allergies & Other Dietary Restrictions</label><br />
            <input type='text' name="allergies" className="bg-white text-black p-1" placeholder="Leave blank if none" defaultValue={state?.allergies} maxLength={50} /><br />

            <input type="checkbox" name="publication_permission" defaultChecked={state?.application_share_consent} required></input> <label>
                I grant permission for ECHOHack to use my name, likeness, voice, and any photographs, video recordings, or audio recordings taken during ECHOHack 2027 for promotional and media purposes,
                including but not limited to publications, websites, social media, and press releases.
            </label><br />

            {
                // Remove this disclaimer later if & when we reach MLH's official Membership Stage.
            }
            <br /><label>We are currently in the process of partnering with MLH. The following 3 checkboxes are for this partnership. If we do not end up partnering with MLH, your information will not be shared.</label> <br /> <br />

            <input type="checkbox" name="conduct_agreement" defaultChecked={state?.conduct_agreement} required></input> <label>
                I have read and agree to the {' '}
                <Link
                    href="https://github.com/MLH/mlh-policies/blob/main/code-of-conduct.md"
                    className="underline"
                > MLH Code of Conduct
                </Link>.
            </label><br />

            <input type="checkbox" name="application_share_consent" defaultChecked={state?.application_share_consent} required></input> <label>
                I authorize you to share my application/registration information with Major League Hacking for event administration, ranking, and administration
                (including the creation of linked accounts on MLH and DEV ({''}
                <Link
                    href="https://dev.to/"
                    className="underline"
                >dev.to
                </Link>
                )) in line with the {' '}
                <Link
                    href="https://www.mlh.io/privacy"
                    className="underline"
                > MLH Privacy Policy
                </Link>. I further agree to the terms of both the {' '}
                <Link
                    href="https://github.com/MLH/mlh-policies/blob/main/contest-terms.md"
                    className="underline"
                > MLH Contest Terms and Conditions
                </Link> and the {' '}
                <Link
                    href="https://www.mlh.io/privacy"
                    className="underline"
                > MLH Privacy Policy
                </Link>.
            </label><br />

            <input type="checkbox" name="comm_consent" defaultChecked={state?.comms_consent}></input> <label>
                I authorize MLH + DEV to send me occasional emails about relevant events, career opportunities, and community announcements. (Optional)
            </label><br />

            <input type="checkbox" name="eligibility_confirmation" defaultChecked={state?.eligibility_confirmation} required></input> <label>
                Please confirm that you are 18+ and a current college student.
            </label><br />

            <br /> <label>Please review all answers before submitting.</label> <br />
            <button
                className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
                type="submit"
                disabled={isPending}
            >
                {isPending ? 'Submitting...' : 'Submit'}
            </button>
        </form>
    )
}