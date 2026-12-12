import { LucideIcon, LayoutDashboard, TagPlus, ShoppingCartPlus } from "lucide-react";

interface SidebarItem {
  href: `/${string}`;
  label: string;
  icon?: LucideIcon;
}

export const sidebarItems = ( role: 'admin' | 'user', orgSlug?: string,): SidebarItem[] => {
    if (orgSlug) return [
        {
            href: `/${orgSlug}`,
            label: "Overview",
            icon: LayoutDashboard,
        },
        {
            href: `/${orgSlug}/sell`,
            label: 'Sell',
            icon: TagPlus
        },
        {
            href: `/${orgSlug}/buy`,
            label: 'Buy',
            icon: ShoppingCartPlus
        }
    ]
   if (role === 'admin') return [
  {
    href: "/admin",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
];
return []
}