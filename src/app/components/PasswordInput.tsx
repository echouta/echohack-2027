"use client"
import { useState } from "react"


interface PasswordProps {
    form_name: string
    required?: boolean
    ariaDescribedBy?: string
}



export default function PasswordInput({ form_name, required, ariaDescribedBy }: PasswordProps) {
    const [toggled, setToggled] = useState(false); // change data type later
    return (
        <div>
            <input
                type={toggled ? "text" : "password"}
                className="bg-white text-black p-1"
                name={form_name}
                id={form_name}
                autoComplete="current-password"
                aria-describedby={ariaDescribedBy ?? ""}
                required={required ?? false}
            />
            <button
                className="rounded-lg bg-white px-3 py-2 m-1 font-semibold text-blue-900 hover:bg-blue-100"
                onClick={() => setToggled(prev => !prev)}
                type="button"

            >{toggled ? "X" : "O"}</button>
        </div>

    )
}