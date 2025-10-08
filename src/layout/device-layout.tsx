import {
    Bell,
    Moon,
    Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppSidebar } from "@/components/dashboard/side-bar";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList,
} from "@/components/ui/breadcrumb";
import HelmetWrapper from "@/components/custom/helmet-wrapper";
import AskImraboDialog from "@/components/custom/ask-imrabo-dialog";
import React from "react";
import withAuth from "@/utils/withAuth";

const DeviceLayout: React.FC = () => {
    // const [chatOpen, setChatOpen] = useState(false);
    const location = useLocation();

    const pathSegments = location.pathname.split("/").filter(Boolean);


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

    return (
        <>
            <HelmetWrapper title="Dashboard" description="" />
            <SidebarProvider className="rounded overflow-hidden h-screen">
                <AppSidebar />
                <SidebarInset >
                    {/* Header */}
                    <header className="flex h-16 shrink-0 items-center justify-between  px-4 border-b border-zinc-300 dark:border-zinc-800">
                        <div className="flex items-center gap-2 justify-center">
                            <SidebarTrigger className="dark:text-white" />
                            <Breadcrumb className="hidden md:block mt-0.5">
                                <BreadcrumbList>
                                    {pathSegments.map((segment, index) => {
                                        const href = `/${pathSegments.slice(0, index + 1).join("/")}`;
                                        const isLast = index === pathSegments.length - 1;
                                        const formattedSegment = segment
                                            .replace(/-/g, " ")
                                            .replace(/\b\w/g, (char) => char.toUpperCase());

                                        return isLast ? (
                                            <BreadcrumbItem key={href}>
                                                <Button size="sm" variant="link" className="dark:text-white text-black">
                                                    {formattedSegment}
                                                </Button>
                                            </BreadcrumbItem>
                                        ) : (
                                            <BreadcrumbItem key={href}>
                                                <>
                                                    <Link to={href}>
                                                        <Button size="sm" variant="link" className="dark:text-zinc-400 text-zinc-700">
                                                            {formattedSegment}
                                                        </Button>
                                                    </Link>
                                                    <span className="mx-2">/</span>
                                                </>
                                            </BreadcrumbItem>
                                        );
                                    })}
                                </BreadcrumbList>
                            </Breadcrumb>
                        </div>

                        <div className="flex flex-row items-center justify-center h-full gap-2">



                            <Button variant='ghost' onClick={toggleTheme}>
                                {isDarkMode ? <Sun /> : <Moon />}
                            </Button>
                            <Button variant='ghost'>
                                <Bell />
                            </Button>
                            <AskImraboDialog />
                        </div>
                    </header>

                    {/* Main Content */}
                    <main className="flex-1 p-6  overflow-y-auto">
                        <Outlet />
                    </main>


                </SidebarInset>
            </SidebarProvider>
        </>
    );
}


export default withAuth(DeviceLayout);