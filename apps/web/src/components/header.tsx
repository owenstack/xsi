import { Separator } from '@xsi/ui/components/separator'
import {SidebarTrigger} from '@xsi/ui/components/sidebar'

export function Header() {
    return (
        <header className='flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear border-b'>
            <div className='flex items-center gap-2 px-4'>
                <SidebarTrigger />
                <Separator orientation='vertical' />
            </div>
        </header>
    )
}