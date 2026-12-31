import { type EmailOtpType } from '@supabase/supabase-js'
import { redirect } from 'next/navigation'
import { type NextRequest } from 'next/server'

import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
    const { searchParams, origin, host } = new URL(request.url)
    const token_hash = searchParams.get('token_hash')
    const type = searchParams.get('type') as EmailOtpType | null
    const target = URL.parse(searchParams.get('next') ?? '/', origin)
    const next =
        target &&
            ['http:', 'https:'].includes(target.protocol) &&
            target.host === host &&
            !target.pathname.startsWith('//')
            ? `${target.pathname}${target.search}${target.hash}`
            : '/'

    if (token_hash && type) {
        const supabase = await createClient()

        const { error } = await supabase.auth.verifyOtp({
            type,
            token_hash,
        })
        if (!error) {
            redirect(next)
        }
    }

    redirect('/auth/auth-code-error')
}