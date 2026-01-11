import {
  Home,
  Users,
  UserCog,
  Settings,
  Boxes,
  Package,
  Clock3,
  AlertTriangle,
  Layers,
  ListTree,
  Tags,
  ListChecks,
  ClipboardCheck,
  Barcode,
  QrCode,
  Layers3,
  RefreshCcw,
  ArrowLeftRight,
  ShoppingCart,
  FileText,
  Undo2,
  FileSignature,
} from "lucide-react";

export interface MenuItem {
  title: string;
  icon: React.ElementType;
  link?: string;
  role?: "admin" | "user" | "all";
  section?: string;
  children?: MenuItem[];
}

export const sidebarMenus: MenuItem[] = [
  // MAIN
  {
    section: "Main",
    title: "Dashboard",
    icon: Home,
    link: "/dashboard",
    role: "all",
  },



  // SALES
  {
    section: "Account",
    title: "Manage Account",
    icon: ShoppingCart,
    link: "/dashboard/account",
    role: "admin",
    children: [
      {
        title: "Member  List",
        icon: FileText,
        link: "/dashboard/account/member-list",
        role: "admin",
      },
      {
        title: "Agent List",
        icon: Undo2,
        link: "/dashboard/account/return",
        role: "admin",
      },
      {
        title: "Add Agent",
        icon: FileSignature,
        link: "/dashboard/account/add-agent",
        role: "admin",
      },
      {
        title: "Sub Account",
        icon: FileSignature,
        link: "/dashboard/account/sub-account",
        role: "admin",
      },
    ],
  },
// Report
  {
    section: "Report",
    title: "Manage Report",
    icon: ShoppingCart,
    link: "/dashboard/account",
    role: "admin",
    children: [
      {
        title: "Daily win loss",
        icon: FileText,
        link: "/dashboard/report/agentslotcasinowinloss",
        role: "admin",
      },
      {
        title: "Customize daily win loss",
        icon: FileText,
        link: "/dashboard/report/customizewinloss",
        role: "admin",
      },
      {
        title: "Agent Balance",
        icon: FileText,
        link: "/dashboard/report/agent-balance",
        role: "admin",
      },
      {
        title: "Credit Transaction",
        icon: FileText,
        link: "/dashboard/report/wallettransaction",
        role: "admin",
      },
     
    ],
  },
  // ACCOUNT
  {
    section: "Account",
    title: "Profile",
    icon: Users,
    link: "/dashboard/profile",
    role: "admin",
  },
  {
    title: "Settings",
    icon: Settings,
    link: "/dashboard/settings",
    role: "admin",
  },
];
