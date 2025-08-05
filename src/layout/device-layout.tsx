
import { useState } from "react";
import {
    MessageCircle,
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

export default function DeviceLayout() {
    const [chatOpen, setChatOpen] = useState(false);
    const location = useLocation();

    const pathSegments = location.pathname.split("/").filter(Boolean);

    return (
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


                </header>

                {/* Main Content */}
                <main className="flex-1 p-6  overflow-y-auto">
                    <Outlet />
                </main>

                {/* Floating Action Button */}
                <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
                    <FloatingButton
                        icon={<MessageCircle className="w-5 h-5" />}
                        bgColor="bg-purple-900"
                        onClick={() => setChatOpen(prev => !prev)}
                        label="Support Chat"
                    />
                </div>

                {/* Chat UI */}
                {chatOpen && (
                    <FloatingPanel title="Support Chat" onClose={() => setChatOpen(false)}>
                        <div className="flex-1 p-4 overflow-y-auto text-sm">
                            Hi there! 👋<br />How can we help you today?
                        </div>
                        <div className="p-2 border-t bg-zinc-50 dark:bg-zinc-800">
                            <input
                                type="text"
                                placeholder="Type a message..."
                                className="w-full px-3 py-2 text-sm rounded-md border bg-white dark:bg-zinc-900 focus:outline-none"
                            />
                        </div>
                    </FloatingPanel>
                )}
            </SidebarInset>
        </SidebarProvider>
    );
}

function FloatingButton({
    icon,
    onClick,
    label,
}: {
    icon: React.ReactNode;
    onClick: () => void;
    bgColor: string;
    label: string;
}) {
    return (
        <Button
            style={{ backgroundColor: '#611f69' }}
            onClick={onClick}
            className={`flex items-center gap-2 rounded shadow-lg px-4 py-2 text-white hover:opacity-90`}
        >
            {icon}
            <span className="text-xs font-medium">{label}</span>
        </Button>
    );
}

function FloatingPanel({
    title,
    children,
    onClose,
}: {
    title: string;
    children: React.ReactNode;
    onClose: () => void;
}) {
    return (
        <div className="fixed bottom-17 right-5 w-80 max-h-[65vh] flex flex-col bg-white dark:bg-zinc-900 rounded border shadow-lg overflow-hidden z-50">
            <div className="flex items-center justify-between p-3 border-b bg-zinc-50 dark:bg-zinc-800 font-medium">
                {title}
                <button onClick={onClose} className="text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-white">
                    ✕
                </button>
            </div>
            {children}
        </div>
    );
}