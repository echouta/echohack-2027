'use client';

import { useRouter } from 'next/navigation';

export default function NavButton({ href, label }: { href: string; label: string }) {
    const router = useRouter();

    return (
        <button
            className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-100"
            onClick={() => router.push(href)}>
            {label}
        </button>
    );
}