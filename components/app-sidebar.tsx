// "use client";

// import * as React from "react";
// import { useTranslations } from "next-intl";
// import { NavMain } from "@/components/nav-main";
// import { TeamSwitcher } from "@/components/team-switcher";
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarHeader,
//   SidebarRail,
// } from "@/components/ui/sidebar";
// import {
//   Home,
//   CircleIcon,
//   Star,
//   MessageCircle,
//   Users,
//   ShieldCheckIcon,
//   BookOpenIcon,
//   ClipboardListIcon,
//   MegaphoneIcon,
//   ReceiptTextIcon,
//   UserRoundIcon,
//   ChartNoAxesCombined,
// } from "lucide-react";
// import { RxDashboard } from "react-icons/rx";
// import { LuNotepadText } from "react-icons/lu";
// import routes from "@/data/routes.json";
// import { can } from "@/lib/permissions";


// const navKeys: Record<string, string> = {
//   overview: "overview",
//   "order-guide": "orderGuide",
//   catalog: "catalog",
//   "my-orders": "myOrders",
//   metrics: "metrics",
//   invoices: "invoices",
//   messages: "messages",
//   employees: "employees",
//   users: "users",
// };

// const routePermissions: Record<string, string> = {
//   employees: "employee.view",
//   users: "employee.view",
//   invoices: "invoice.list",
//   metrics: "dashboard.customize"
// };
// export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
//    const t = useTranslations("nav");
//   const routeGroup = routes.customer
//     const [role, setRole] = React.useState<string | null>(null);
//   React.useEffect(() => {
//     const code = (localStorage.getItem("roles") ?? "").trim().toUpperCase();
//     setRole(code || null);
//   }, []);

//   const pageIcons: Record<string, React.ComponentType<{ className?: string }>> = {
//     overview: Home,
//     "order-guide": Star,
//     catalog: BookOpenIcon,
//     "my-orders": LuNotepadText,
//     invoices: ReceiptTextIcon,
//     messages: MessageCircle,
//     metrics: ChartNoAxesCombined,
//     employees: Users,
//     orders: ClipboardListIcon,
//     "roles-permissions": ShieldCheckIcon,
//     profile: UserRoundIcon,
//     promotions: MegaphoneIcon,
//   }

//   const navMain = routeGroup.routes
//     // hide menus the logged-in role has no permission for
//     .filter((page) => {
//       const permissionKey = routePermissions[page.id];
//       return !permissionKey || can(role, permissionKey);
//     })
//     .map((page) => {
//       const Icon = pageIcons[page.id] ?? CircleIcon;

//       return {
//         title: navKeys[page.id] ? t(navKeys[page.id]) : page.title,
//         url: page.path,
//         icon: <Icon className="text-brand" />,
//       };
//     });

//   return (
//     <Sidebar collapsible="icon" {...props}>
//       <SidebarHeader>
//         <TeamSwitcher />
//       </SidebarHeader>
//       <SidebarContent>
//         <NavMain items={navMain} />
//       </SidebarContent>
//       <SidebarRail />
//     </Sidebar>
//   );
// }

"use client";

import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslations } from "next-intl";
import { NavMain } from "@/components/nav-main";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  Home,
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
import { LuNotepadText } from "react-icons/lu";
import routes from "@/data/routes.json";
import { can } from "@/lib/permissions";
import { GetMessageunreadCount } from "../redux/slices/getSlice";

const UNREAD_POLL_MS = 30000;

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
  metrics: "dashboard.customize",
};

const pageIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  overview: Home,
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
};

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const t = useTranslations("nav");
  const dispatch = useDispatch<any>();
  const [role, setRole] = React.useState<string | null>(null);

  // ───────────── Chat unread count ─────────────
  const unreadCount = useSelector(
    (state: any) => state.getSlice.messagesunreadData?.unreadCount ?? 0
  );

  React.useEffect(() => {
    const load = () => {
      if (!document.hidden) dispatch(GetMessageunreadCount(undefined));
    };

    load();
    const timer = setInterval(load, UNREAD_POLL_MS);
    document.addEventListener("visibilitychange", load);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
    };
  }, [dispatch]);

  React.useEffect(() => {
    const code = (localStorage.getItem("roles") ?? "").trim().toUpperCase();
    setRole(code || null);
  }, []);

  const navMain = routes.customer.routes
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
        badge: page.id === "messages" ? unreadCount : 0,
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
      <SidebarRail />
    </Sidebar>
  );
}
