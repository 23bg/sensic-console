import { DeviceType } from "@/types/device.type";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge"; // ✅ from shadcn/ui, not lucide-react
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { Link } from "react-router-dom";

// Factory function to generate columns with pagination support
export const getDeviceColumns = (pageIndex: number, pageSize: number): ColumnDef<DeviceType>[] => [
    {
        header: "S. No.",
        cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
        enableHiding: false,
    },
    {
        accessorKey: "deviceId",
        header: "Device ID",
        cell: ({ row }) => (
            <div className="font-mono text-sm text-muted-foreground">
                {row.getValue("deviceId")}
            </div>
        ),
        enableHiding: false,
    },
    {
        accessorKey: "deviceName",
        header: "Device Name",
        cell: ({ row }) => (
            <div className="font-medium text-foreground">
                {row.getValue("deviceName") || "N/A"}
            </div>
        ),
    },
    {
        accessorKey: "deviceType",
        header: "Device Type",
        cell: ({ row }) => (
            <Badge variant="outline" className="text-xs">
                {row.getValue("deviceType") || "N/A"}
            </Badge>
        ),
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
            <Badge variant="outline" className="text-xs">
                {row.getValue("status") || "N/A"}
            </Badge>
        ),
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const device = row.original

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => console.log("View", device.id)}>
                            <Link to={device.id}>
                                View details</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => console.log("Edit", device.id)}>
                            Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => console.log("Delete", device.id)}
                        >
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },
    // Add more columns here if your device object has more fields
];
