'use client';
// 
import { useActionState } from "react";
import { ApplicationState, applyAction } from "@/actions";
import Link from "next/link";

export default function ApplicationForm() {
    const initialState: ApplicationState = {}
    const [state, formAction, isPending] = useActionState(applyAction, initialState)
    return (
        <form action={formAction} className="bg-blue-950 p-2">

            <label className="text-4xl font-bold">ECHOHack Application</label><br />

            {state?.error && <p className="mt-4 text-red-300">{state.error}</p>}

            <label>First Name</label><br />
            <input type='text' name="first_name" defaultValue="{state?.first_name}" minLength={3} maxLength={50} required className="bg-white text-black p-1" /><br />

            <label>Last Name</label><br />
            <input type='text' name="last_name" defaultValue="{state?.last_name}" minLength={3} maxLength={50} required className="bg-white text-black p-1" /><br />

            <label>Age</label><br />
            <input type='text' name="age" defaultValue="{state?.age}" required className="bg-white text-black p-1" /><br />

            <label>Phone Number</label><br />
            <input type='tel' name="last_name" defaultValue="{state?.phone_number}" maxLength={20} required className="bg-white text-black p-1" /><br />

            <label>School</label><br />
            <select name="school" className="bg-white text-black p-1">
                <option value="TBD">TBD</option>
            </select> <br />

            <label>Major</label><br />
            <select name="major" className="bg-white text-black p-1">
                <option value="Computer Science">Computer Science</option>
                <option value="Computer Engineering">Computer Engineering</option>
                <option value="Mechanical Engineering">Mechnical Engineering</option>
                <option value="Other">Other</option>
            </select> <br />

            <label>Anticipated Graduation Year</label><br />
            <select name="grad_year" className="bg-white text-black p-1">
                <option value="2027">2027</option>
                <option value="2028">2028</option>
                <option value="2029">2029</option>
                <option value="2030">2030</option>
            </select> <br />

            <label>Current Level of Study</label><br />
            <select name="level_of_study" className="bg-white text-black p-1">
                <option value="2027">2027</option>
                <option value="2028">2028</option>
                <option value="2029">2029</option>
                <option value="2030">2030</option>
            </select> <br />

            <label>Country of Residence</label><br />
            <select name="country" className="bg-white text-black p-1">
                <option value="TBD">TBD</option>
            </select> <br />

            <label>Gender</label><br />
            <select name="gender" className="bg-white text-black p-1">
                <option value="2027">2027</option>
                <option value="2028">2028</option>
                <option value="2029">2029</option>
                <option value="Other">Prefer to self-describe</option>
            </select> <br />

            <label>Race</label><br />
            <div id="race_checkbox">
                <input type="checkbox" name="Black or African-American"></input> <label>Black or African-American</label><br />
                <input type="checkbox" name="Asian (Other)"></input> <label>Asian (Other)</label><br />
                <input type="checkbox" name="Prefer not to answer"></input> <label>Prefer not to answer</label><br />
                <input type="checkbox" name="Prefer to self-describe"></input> <label>Prefer to self-describe</label><br />
            </div>

            <label>Number of Hackathons Attended</label><br />
            <select name="prev_hackathons" className="bg-white text-black p-1">
                <option value="First time">First time</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
            </select> <br />

            <label>Resume</label><br />
            <input type="file" id="file-upload" name="file" className="sr-only"></input>
            <label htmlFor="file-upload" className="cursor-pointer inline-block rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100 transition">Submit File</label> <br />
            <label>PDF only, 4 MB max</label><br />
            <label>Companies will use this resume to offer interviews for internships and full-time positions.</label><br />

            <label>Additional Links (Optional)</label><br />
            <input type='text' name="additional_links" placeholder="ex. GitHub, LinkedIn, Devpost, personal website, etc." defaultValue="{state?.additional_links}" maxLength={250} required className="bg-white text-black p-1" /><br />

            <label>Anything else you want us to know? (Optional)</label><br />
            <textarea name="additional_info" className="bg-white text-black p-1"></textarea> <br />

            <label>ECHOHack cares greatly about the experience of our hackers. In a few words, what do you hope most to gain out of this event?</label><br />
            <textarea name="additional_info" className="bg-white text-black p-1"></textarea> <br />

            <label>T-Shirt Size</label><br />
            <select name="shirt_size" className="bg-white text-black p-1">
                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
            </select> <br />

            <label>Dietary Restrictions</label><br />
            <select name="diet_restrictions" className="bg-white text-black p-1">
                <option value="None">None</option>
                <option value="Vegetarian">Vegeterian</option>
                <option value="Vegan">Vegan</option>
                <option value="Celiac Disease">Celiac Disease</option>
                <option value="Kosher">Kosher</option>
                <option value="Halal">Halal</option>
            </select> <br />

            <label>Food Allergies</label><br />
            <input type='text' name="allergies" placeholder="Leave blank if none" defaultValue="{state?.allergies}" maxLength={50} required className="bg-white text-black p-1" /><br />

            <input type="checkbox" name="publication_permission"></input> <label>
                I grant permission for ECHOHack to use my name, likeness, voice, and any photographs, video recordings, or audio recordings taken during ECHOHack 2027 for promotional and media purposes,
                including but not limited to publications, websites, social media, and press releases.
            </label><br />

            <input type="checkbox" name="conduct_agreement"></input> <label>
                I have read and agree to the {' '}
                <Link
                    href="https://github.com/MLH/mlh-policies/blob/main/code-of-conduct.md"
                    className="underline"
                > MLH Code of Conduct
                </Link>.
            </label><br />

            <input type="checkbox" name="application_share_consent"></input> <label>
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

            <input type="checkbox" name="eligibility_confirmation"></input> <label>
                Please confirm that you are 18+ and a current college student.
            </label><br />

            <br />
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