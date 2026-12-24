'use client';

import { useRouter } from 'next/navigation';

interface NavButtonProps {
    href: string;
    label: string;
    disabled?: boolean;
    hidden?: boolean;
    className?: string;
}

export default function NavButton({ href, label, disabled, hidden, className }: NavButtonProps) {
    const router = useRouter();
    return (
        <button
            className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-100"
            onClick={() => router.push(href)}
            disabled={disabled}
            hidden={hidden}
        >
            {label}
        </button>
    );
}