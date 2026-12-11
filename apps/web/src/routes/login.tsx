import { createFileRoute } from '@tanstack/react-router'
import {z} from 'zod'
import {useForm} from '@tanstack/react-form'
import {toast} from 'sonner'
import {signIn} from '@/lib/auth-client'

const searchSchema = z.object({
    next: z.string().catch('/'),
})

export const Route = createFileRoute('/login')({
  component: RouteComponent,
  validateSearch: searchSchema
})

const formSchema = z.object({
    email: z.email()
})

function RouteComponent() {
    const form = useForm({
        defaultValues: {
            email: ''
        },
        validators: {
            onSubmit: formSchema
        },
        onSubmit: async ({value}) => {
            const {email} = value
            toast.promise(signIn.magicLink({email, callbackURL: next}), {
                loading: 'Sending magic link...',
                success: res => {
                    if (res.error) {
                        return {
                            message: 'Error sending magic link',
                            description: res.error.message,
                            type: 'error' as const
                        }
                    }
                    return {
                        message: 'Magic link sent',
                        description: `Check your email (${email}) for the magic link to sign in.`,
                    }
                },
                error: 'Error sending magic link'
            })
        }
    })
    const {next} = Route.useSearch()
  return <div>Hello "/login"!</div>
}
