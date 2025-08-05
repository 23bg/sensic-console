"use client"

import * as React from "react"
import {
    Users,
    Gamepad,
    HelpCircle,
    LifeBuoy,
    PhoneCall,
    SquareTerminal,
    SettingsIcon,
    TrendingUp,
    MoonIcon,
    BuildingIcon,
    User,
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


import logo from "../../../public/favicon.svg"
import { Link } from "react-router-dom"
import ROUTES from "@/routes/constants-routes"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const [isDarkMode, setIsDarkMode] = React.useState<boolean | null>(null);
    const [, setLoading] = React.useState(true);

    React.useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "dark") {
            document.documentElement.classList.add("dark");
            setIsDarkMode(true);
        } else {
            document.documentElement.classList.remove("dark");
            setIsDarkMode(false);
        }
        setLoading(false);
    }, []);

    const toggleTheme = () => {
        if (isDarkMode === null) return;
        const newTheme = !isDarkMode ? "dark" : "light";
        setIsDarkMode(!isDarkMode);
        document.documentElement.classList.toggle("dark", newTheme === "dark");
        localStorage.setItem("theme", newTheme);
    };

    const data = {
    IconTitle: [
        {
            title: "Imrabo",
            url: ROUTES.ROOT,
            icon: SquareTerminal,
            isActive: true,
        },

    ],

    navMain: [
        {
            title: "Devices",
            url: ROUTES.DEVICES.LIST,
            icon: Gamepad,

        },
        {
            title: "Members",
            url: ROUTES.MEMBERS,
            icon: Users,

        },
        {
            title: "Usages",
            url: '',
            icon: TrendingUp,

        },
        {
            title: "Settings",
            url: ROUTES.SETTING,
            icon: SettingsIcon,

        },
    ],
    Overview: [
        {
            title: "Dashboard",
            url: ROUTES.ROOT,
            icon: SquareTerminal,
            isActive: true,
        },

    ],
    support: [
        {
            title: "Help Center",
            url: ROUTES.HELP_CENTER,
            icon: LifeBuoy,
        },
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
            title: "Dark Mode",
            icon: MoonIcon,
            onclick: () =>  toggleTheme(),
        },
        {
            title: "Organization",
            url: ROUTES.CONTACT,
            icon: BuildingIcon,
        },
        {
            title: "Profile",
            url: ROUTES.FAQs,
            icon: User,
        },
    ],

}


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
