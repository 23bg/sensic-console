import { useEffect, useState } from "react";
import { useLocation, useNavigate, Outlet, Link } from "react-router-dom";
import {
  SunIcon,
  MoonIcon,
  UserCircleIcon,
  Settings,
  LogOutIcon,
  UserRoundIcon,
  Building
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppSidebar } from "@/components/dashboard/side-bar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import ROUTES from "@/routes/constants-routes";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    navigate("/");
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-zinc-300 dark:bg-zinc-800">
        Loading...
      </div>
    );

  const pathSegments = location.pathname.split("/").filter(Boolean);

  return (
    <SidebarProvider className="rounded overflow-hidden h-screen">
      <AppSidebar />
      <SidebarInset className="rounded">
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

          <div className="flex items-center gap-3">
          <Link to={ROUTES.PROFILE_ORG}>
          <Button variant="ghost">
                <Building className="h-5 w-5" /> 
            </Button>
          </Link>
            <div className="h-5 w-1">
            <Separator orientation="vertical" />
            </div>
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {isDarkMode ? (
                <SunIcon className="h-5 w-5 text-blue-500" />
              ) : (
                <MoonIcon className="h-5 w-5 text-blue-500" />
              )}
            </Button>
          
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <UserRoundIcon className="h-14 w-14 dark:text-white" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuGroup>
                  <Link to={ROUTES.PROFILE}>
                    <DropdownMenuItem>
                      <UserCircleIcon className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>
                  </Link>
                  <Link to={ROUTES.SETTING}>
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                  </Link>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-500">
                  <LogOutIcon className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main  className='overflow-hidden'>
          <ScrollArea className="h-screen">
            <Outlet />
          </ScrollArea>
        </main>

      
      </SidebarInset>
    </SidebarProvider>
  );
}
