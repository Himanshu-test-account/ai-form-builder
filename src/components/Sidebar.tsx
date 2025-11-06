// src/components/DashboardSidebar.tsx
import React from "react";
import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";

import { ChartSpline, ClipboardList } from "lucide-react";
import { Separator } from "./ui/separator";
import UpgradeButton from "./UpgradeButton";
import { currentUser } from "@clerk/nextjs/server";

type MenuItem = {
  title: string;
  url: string;
  icon: React.ReactNode;
};

// Sidebar menu items
const items: MenuItem[] = [
  {
    title: "Analytics",
    url: "/dashboard/analytics",
    icon: <ChartSpline />,
  },
  {
    title: "My Forms",
    url: "/dashboard/forms",
    icon: <ClipboardList />,
  },
];

const DashboardSidebar = async () => {
  // Fetch the currently logged-in user (server-side)
  const user = await currentUser();

  // If user is not logged in, you can redirect or show a default sidebar
  if (!user) {
    return (
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>
              <Link href="/" className="font-bold text-lg">
                Formify.ai
              </Link>
            </SidebarGroupLabel>
            <Separator className="my-2" />
            <SidebarGroupContent>
              <p className="text-gray-500">Please sign in to see your dashboard.</p>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    );
  }

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center justify-between">
            <Link href="/" className="font-bold text-lg">
              Formify.ai - {user.firstName || "User"}
            </Link>
          </SidebarGroupLabel>
          <Separator className="my-2" />
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className="flex items-center gap-2">
                      {item.icon}
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <UpgradeButton userId={user.id} />
      </SidebarFooter>
    </Sidebar>
  );
};

export default DashboardSidebar;
