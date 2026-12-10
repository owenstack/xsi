import {render} from 'react-email'
import type {VercelInviteUserEmailProps}, EmailSignIn from './vercel-invite-user'

export async function EmailSignInHtml(props: VercelInviteUserEmailProps) {
    return await render(<EmailSignIn {...props} />)
}