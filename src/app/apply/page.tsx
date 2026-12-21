"use client"

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from 'next/link'
import ApplicationForm from "../components/ApplicationForm";

// TODO: disable access if not logged in & verified

export default function ApplicationPage() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-900">
            <ApplicationForm></ApplicationForm>
        </main>
    )
}