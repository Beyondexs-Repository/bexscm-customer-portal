"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
// import { LocaleSwitcher } from "@/components/locale-switcher";
// import { ModeToggle } from "@/components/mode-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  CircleIcon,
  Star,
  MessageCircle,
  Users,
  ShieldCheckIcon,
  BookOpenIcon,
  ClipboardListIcon,
  MegaphoneIcon,
  ReceiptTextIcon,
  UserRoundIcon,
  ChartNoAxesCombined,
} from "lucide-react";
import { RxDashboard } from "react-icons/rx";
import { LuNotepadText } from "react-icons/lu";
import routes from "@/data/routes.json";
// import { LocationSwitcher } from "./location-switcher";
import { can } from "@/lib/permissions";


const navKeys: Record<string, string> = {
  overview: "overview",
  "order-guide": "orderGuide",
  catalog: "catalog",
  "my-orders": "myOrders",
  metrics: "metrics",
  invoices: "invoices",
  messages: "messages",
  employees: "employees",
  users: "users",
};

const routePermissions: Record<string, string> = {
  employees: "employee.view",
  users: "employee.view",
  invoices: "invoice.list",
  metrics: "dashboard.customize"
};
export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
   const t = useTranslations("nav");
  const routeGroup = routes.customer
    const [role, setRole] = React.useState<string | null>(null);
  React.useEffect(() => {
    const code = (localStorage.getItem("roles") ?? "").trim().toUpperCase();
    setRole(code || null);
  }, []);

  const pageIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    overview: RxDashboard,
    "order-guide": Star,
    catalog: BookOpenIcon,
    "my-orders": LuNotepadText,
    invoices: ReceiptTextIcon,
    messages: MessageCircle,
    metrics: ChartNoAxesCombined,
    employees: Users,
    orders: ClipboardListIcon,
    "roles-permissions": ShieldCheckIcon,
    profile: UserRoundIcon,
    promotions: MegaphoneIcon,
  }

  const navMain = routeGroup.routes
    // hide menus the logged-in role has no permission for
    .filter((page) => {
      const permissionKey = routePermissions[page.id];
      return !permissionKey || can(role, permissionKey);
    })
    .map((page) => {
      const Icon = pageIcons[page.id] ?? CircleIcon;

      return {
        title: navKeys[page.id] ? t(navKeys[page.id]) : page.title,
        url: page.path,
        icon: <Icon className="text-brand" />,
      };
    });

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
      </SidebarContent>
      <SidebarFooter>
        {/* <LocationSwitcher /> */}
        <Separator className="my-1" />
        {/* <div className="flex flex-col gap-0.5">
          <LocaleSwitcher />
          <ModeToggle />
        </div>
        <Separator className="my-1" /> */}
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
