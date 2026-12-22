'use client';

import { useRouter } from 'next/navigation';

export default function NavButton({ href, label }: { href: string; label: string }) {
    const router = useRouter();

    return (
        <button onClick={() => router.push(href)}>
            {label}
        </button>
    );
}