import Link from 'next/link';
import Image from 'next/image'
import Logo from '@/assets/images/echo-hack_27_logo.png'
import { logoutAction } from '@/actions';

export default function ApplyHeader() {
    return (
        <header className="flex items-center justify-between p-4 border-b">
            <button type="button"></button>
            <Link href="/" className="font-bold text-xl">
                <Image
                    src={Logo}
                    width={75}
                    height={75}
                    alt="echo hack 2027 logo"
                    loading="eager"
                />
            </Link>
            <nav className="flex gap-4">
                <button
                    onClick={logoutAction}
                >Logout</button>
            </nav>
        </header>
    );
}