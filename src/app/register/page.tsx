"use client";

import { useState } from "react";

export default function RegisterPage() {
    const [error, setError] = useState<string | null>(null);

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
            <label className="text-4xl font-bold">Register</label><br />
            <form className="bg-blue-950 p-2">

                <label>Email</label><br />
                <input type="email" id="email" name="email" className="bg-white text-black p-1" /><br />

                <label>Password</label><br />
                <input type="password" className="bg-white text-black p-1" /><br />

                <label>Confirm Password</label><br />
                <input type="password" className="bg-white text-black p-1" /><br />

                <label>Password must be at least 8 characters and include uppercase, lowercase, and a number.</label><br />
                <button
                    className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
                >
                    Create Account
                </button>

            </form>
            <button
                className="rounded-lg bg-white px-6 py-3 m-1 font-semibold text-blue-900 hover:bg-blue-100"
            >
                Sign In
            </button>
            {error && <p className="mt-4 text-red-300">{error}</p>}
        </main>
    );
}