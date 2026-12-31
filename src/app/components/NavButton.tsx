'use client';

// for use in server pages

import { useLinkStatus } from 'next/link';
import Link from 'next/link';

interface NavButtonProps {
    href: string;
    label: string;
    disabled?: boolean;
    hidden?: boolean;
    className?: string;
    pendingLabel?: string;
}

function LinkLabel({ label, pendingLabel }: { label: string; pendingLabel?: string }) {
    const { pending } = useLinkStatus();
    return <>{pending && pendingLabel ? pendingLabel : label}</>;
}

export default function NavButton({ href, label, disabled, hidden, className, pendingLabel }: NavButtonProps) {
    if (disabled) {
        return (
            <></>
        )
    }

    return (
        <Link
            href={href}
            hidden={hidden}
            className={className ?? "rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-100"}>
            <LinkLabel label={label} pendingLabel={pendingLabel ?? label} />
        </Link>
    );
}