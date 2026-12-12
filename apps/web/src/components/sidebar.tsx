import {Sidebar, SidebarMenu, SidebarMenuItem, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenuButton, SidebarGroup, useSidebar} from '@xsi/ui/components/sidebar'
import {Logo} from '@/components/logo'
import {sidebarItems} from '@/lib/constants'
import {Link, useNavigate} from '@tanstack/react-router'
import {useSession, signOut} from '@/lib/auth-client'
import {DropdownMenu, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuContent, DropdownMenuSeparator, DropdownMenuGroup} from '@xsi/ui/components/dropdown-menu'
import {Avatar, AvatarFallback, AvatarImage} from '@xsi/ui/components/avatar'
import {getInitials} from '@xsi/ui/lib/utils'
import { ChevronsUpDown, LogOut } from 'lucide-react'
import {toast} from 'sonner'

export function AppSidebar({orgSlug, role}: {orgSlug?: string, role: 'admin' | 'user'}) {
    const {data} = useSession()
    const {isMobile} = useSidebar()
    const navigate = useNavigate()
    const next = role === 'admin' ? '/admin' : orgSlug ? `/${orgSlug}` : '/'
    const handleSignOut = async () => {
        toast.promise(signOut(), {
            loading: 'Signing out...',
            success: res => {
                if (res.error) {
                    return {
                        message: 'Error signing out',
                        description: res.error.message,
                        type: 'error' as const,
                        action: {
                            label: 'Retry',
                            onClick: handleSignOut
                        }
                    }
                }
                navigate({to: '/login', search: {next}})
                return {
                    message: 'Signed out',
                    description: 'You have been signed out successfully'
                }
            },
            error: 'Error signing out',
        })
    }
    return (
        <Sidebar>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton>
                            <Logo wordmark orgSlug={orgSlug} role={role} />
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarMenu>
                        {sidebarItems(role, orgSlug).map((item) => (
                            <SidebarMenuItem key={item.label}>
                                <SidebarMenuButton tooltip={item.label} render={
                                    <Link to={item.href as string} className="flex items-center gap-2">
                                    {item.icon && <item.icon className="size-4" />}
                                    <span>{item.label}</span>
                                    </Link>
                                }/>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger render={
                                <SidebarMenuButton size='lg' >
                                <Avatar className='size-8'>
                                    <AvatarImage src={data?.user?.image ?? undefined} />
                                    <AvatarFallback>{getInitials(data?.user?.name ?? '')}</AvatarFallback>
                                </Avatar>
                                <div className='grid flex-1 text-left text-sm leading-tight'>
                                    <span className='truncate font-medium'>{data?.user?.name}</span>
                                    <span className='truncate text-xs'>{data?.user?.email}</span>
                                </div>
                                <ChevronsUpDown className='size-4' />
                                </SidebarMenuButton>
                            } />
                            <DropdownMenuContent side={isMobile ? 'bottom' : 'right'} className='min-w-56 rounded-lg'>
                                <DropdownMenuGroup>
                                    <DropdownMenuLabel className='p-0 font-medium'>
                                        <div className='flex items-center gap-2 px-1 py-2 text-left text-sm'>
                                            <Avatar className='size-8'>
                                                <AvatarImage src={data?.user?.image ?? undefined} />
                                                <AvatarFallback>{getInitials(data?.user?.name ?? '')}</AvatarFallback>
                                            </Avatar>
                                            <div className='grid flex-1 text-left text-sm leading-tight'>
                                                <span className='truncate font-medium'>{data?.user?.name}</span>
                                                <span className='truncate text-xs'>{data?.user?.email}</span>
                                            </div>
                                        </div>
                                    </DropdownMenuLabel>
                                </DropdownMenuGroup>
                                <DropdownMenuSeparator />
                                <DropdownMenuGroup>
                                    <DropdownMenuItem onClick={handleSignOut} variant='destructive'>
                                        <LogOut />
                                        <span>Sign out</span>
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}