import { linkOptions } from "@tanstack/react-router";
import {
  BuildingComplex,
  LayoutDashboard,
  ShoppingCartPlus,
  TagPlus,
  Users,
} from "lucide-react";

export type UserRole = "admin" | "user";

const orgSidebarItems = (orgSlug: string) => [
  {
    label: "Overview",
    icon: LayoutDashboard,
    link: linkOptions({ to: "/$slug", params: { slug: orgSlug } }),
  },
  {
    label: "Sell",
    icon: TagPlus,
    link: linkOptions({ to: "/$slug/sell", params: { slug: orgSlug } }),
  },
  {
    label: "Buy",
    icon: ShoppingCartPlus,
    link: linkOptions({ to: "/$slug/buy", params: { slug: orgSlug } }),
  },
];

const adminSidebarItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    link: linkOptions({ to: "/admin" }),
  },
  {
    label: "Users",
    icon: Users,
    link: linkOptions({ to: "/admin/users" }),
  },
  {
    label: "Organizations",
    icon: BuildingComplex,
    link: linkOptions({ to: "/admin/orgs" }),
  },
];

export type SidebarItem =
  | ReturnType<typeof orgSidebarItems>[number]
  | (typeof adminSidebarItems)[number];

export interface SidebarItemsOptions {
  /** The active organization. When present it takes precedence over `role`. */
  orgSlug?: string;
  role: UserRole;
}

export function sidebarItems({ orgSlug, role }: SidebarItemsOptions): SidebarItem[] {
  if (orgSlug) {
    return orgSidebarItems(orgSlug);
  }

  if (role === "admin") {
    return adminSidebarItems;
  }

  return [];
}
