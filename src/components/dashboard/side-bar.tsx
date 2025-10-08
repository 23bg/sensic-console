"use client"

import * as React from "react"
import {
    HelpCircle,
    PhoneCall,
    SquareTerminal,
    SettingsIcon,
    LayoutDashboard,
    Cpu,
    Puzzle,
    CreditCard,
    UserCircle,
    Users2,
} from "lucide-react"

import { NavMain } from "./nav-main"

import {
    Sidebar,
    SidebarContent,

    SidebarFooter,

    SidebarGroup,

    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,

} from "@/components/ui/sidebar"


import logo from "@/assets/favicon.svg"
import { Link } from "react-router-dom"
import ROUTES from "@/constant/route.constant"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {




    const data = {
        IconTitle: [
            {
                title: "sensic",
                url: ROUTES.ROOT,
                icon: SquareTerminal,
                isActive: true,
            },
        ],

        Overview: [
            {
                title: "Dashboard",
                url: ROUTES.ROOT,
                icon: LayoutDashboard,
                isActive: true,
            },
        ],

        navMain: [
            {
                title: "Devices",
                url: ROUTES.DEVICES.LIST,
                icon: Cpu,
            },
            {
                title: "Integration",
                url: ROUTES.INTEGRATION, // Adjust route as needed
                icon: Puzzle,
            },
            {
                title: "Billing",
                url: ROUTES.BILLING, // Adjust route
                icon: CreditCard,
            },

            {
                title: "Users",
                url: ROUTES.USERS, // Add this to your routes if missing
                icon: Users2,
            },
            {
                title: "Settings",
                url: ROUTES.SETTINGS,
                icon: SettingsIcon,
            },
        ],

        support: [
            {
                title: "Contact",
                url: ROUTES.CONTACT,
                icon: PhoneCall,
            },
            {
                title: "FAQs",
                url: ROUTES.FAQs,
                icon: HelpCircle,
            },
        ],

        footer: [

            {
                title: "Profile",
                url: ROUTES.PROFILE,
                icon: UserCircle,
            },
        ],
    };


    return (
        <Sidebar collapsible="icon" {...props} variant='inset' className="h-screen overflow-hidden">
            <SidebarHeader className="m-0 p-0">
                <SidebarGroup>
                    <SidebarMenu>
                        <SidebarMenuItem >
                            <SidebarMenuButton asChild>
                                <Link to={'/dashboard'} className="flex items-center gap-2">
                                    <img src={logo} height={25} width={25} alt={""} />

                                    <span className="text-xl font-semibold">Sensic</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarHeader>
            <SidebarContent>

                <NavMain items={data.Overview} title={'Overview'} />
                <NavMain items={data.navMain} title={'Meuns'} />
                <NavMain items={data.support} title={'Help & Support'} />
            </SidebarContent>
            <SidebarFooter className="px-0">
                <NavMain items={data.footer} title={''} />


            </SidebarFooter>


        </Sidebar>
    )
}
