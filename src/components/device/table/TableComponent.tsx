/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import * as React from "react";
import { flexRender } from "@tanstack/react-table";
import { Edit, Eye, MoreHorizontal, Trash2 } from "lucide-react";


import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import ROUTES from "@/routes/constants-routes";


const TableComponent = ({ table, columns }: any) => {
  return (
    <>
      <div className="w-full overflow-x-auto rounded-md border border-border card-shadow bg-white">
        <Table className="min-w-[700px] w-full table-auto">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup: any) => (
              <TableRow key={headerGroup.id} className="bg-muted/50 hover:bg-muted transition-colors">
                {headerGroup.headers.map((header: any) => {
                  const columnId = header.column?.id;
                  const alignClass =
                    columnId === "index"
                      ? "text-center"
                      : columnId === "actions"
                        ? "text-right"
                        : "text-left";

                  return (
                    <TableHead
                      key={header.id}
                      className={`px-4 py-3 font-semibold text-sm text-foreground ${alignClass} border-b border-border`}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
                <TableHead className="px-4 py-3 text-right font-semibold text-sm text-foreground border-b border-border">
                  Actions
                </TableHead>
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row: any) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="hover:bg-muted/30 transition-colors border-b border-border"
                >
                  {row.getVisibleCells().map((cell: any) => {
                    const isIndex = cell.column.id === "index";
                    return (
                      <TableCell
                        key={cell.id}
                        className={`px-4 py-3 text-sm ${
                          isIndex ? "text-center font-medium text-muted-foreground" : "text-left"
                        }`}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    );
                  })}
                  <TableCell className="px-4 py-3 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-accent transition-colors"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 shadow-lg border-border">
                        <Link to={ROUTES.DEVICES.DETAILS(row.original.id)}>
                        <DropdownMenuItem className="hover:bg-accent focus:bg-accent transition-colors">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        </Link>
                        <Link to={ROUTES.DEVICES.UPDATE(row.original.id)}>
                          <DropdownMenuItem className="hover:bg-accent focus:bg-accent transition-colors cursor-pointer">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                        </Link>
                        <DropdownMenuSeparator />
                        <Link href={ROUTES.MERCHANT.DETAILS(row.original.id)} passHref>
                        <DropdownMenuItem className="text-destructive hover:bg-destructive/10 focus:bg-destructive/10 transition-colors cursor-pointer">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                        </Link>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 1}
                  className="h-24 text-center text-muted-foreground"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

export default TableComponent;
