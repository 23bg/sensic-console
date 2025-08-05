"use client"

import { useState } from "react";
import { type LucideIcon } from "lucide-react";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link } from "react-router-dom";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"; // Correct Tooltip import
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";  // Add collapse icons

export function NavMain({
  title,
  items,
}: {
  title: string;
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
}) {
  const [activeGroups, setActiveGroups] = useState<Record<string, boolean>>({});

  // Toggle the active state of a group
  const handleToggleGroup = (title: string) => {
    setActiveGroups((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };



  return (
    <SidebarGroup>
      <SidebarGroupLabel>{title}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            {/* Wrapping each item with Tooltip */}
            <TooltipProvider delayDuration={2000} skipDelayDuration={1000} >
              <Tooltip >
                <TooltipTrigger asChild >
                  <SidebarMenuButton asChild>
                    <Link
                      to={item.url}
                      className={`flex items-center gap-2 p-2 rounded-lg transition-all hover:bg-purple-900`}

                    >
                      {item.icon && (
                        <item.icon
                          className={`w-5 h-5 `}
                        />
                      )}
                      <span>{item.title}</span>

                      {/* If the item has nested items, show collapse icon */}
                      {item.items && (
                        <span className="ml-auto">
                          {activeGroups[item.title] ? (
                            <ChevronUpIcon className="w-4 h-4" onClick={() => handleToggleGroup(item.title)} />
                          ) : (
                            <ChevronDownIcon className="w-4 h-4" onClick={() => handleToggleGroup(item.title)} />
                          )}
                        </span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </TooltipTrigger>
                <TooltipContent side="right" align="center">{item.title}</TooltipContent> {/* Tooltip Content */}
              </Tooltip>
            </TooltipProvider>

            {/* If the group is active, show its sub-items */}
            {item.items && activeGroups[item.title] && (
              <SidebarMenu>
                {item.items.map((subItem) => (
                  <SidebarMenuItem key={subItem.title}>
                    <Link
                      to={subItem.url}
                      className={`ml-6 flex items-center gap-2 p-2 rounded-lg transition-allhover:bg-purple-900`}

                    >
                      <span>{subItem.title}</span>
                    </Link>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            )}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
