/* eslint-disable unused-imports/no-unused-vars */
"use client";

import * as React from "react";
import { ColumnDef } from "@tanstack/react-table";
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
} from "@tanstack/react-table";
import { Building2, Plus } from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/store/hook";
import { getMerchantList } from "@/store/slices/merchant-slice";
import { MerchantTypes } from "@/types/merchant-types";
import { ROUTES } from "@/constants/route-constants";
import { Badge } from "@/components/ui/badge";
import { ListPageWrapper } from "@/components/custom/PageWrapper";
import TableComponent from "./TableComponent";
import { Button } from "@/components/ui/button";
import CommonPaginationControls from "@/components/custom/table/common-pagination";
import { ColumnVisibilityDropdown } from "@/components/custom/table/common-visibility-dropdown";

export function MerchantTable() {
  const dispatch = useAppDispatch();
  const { list, loading, error, totalPages, total } = useAppSelector(
    (state) => state.merchant,
  );

  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({ id: false });
  const [rowSelection, setRowSelection] = React.useState({});
  const [pageIndex, setPageIndex] = React.useState(0);
  const [pageSize, setPageSize] = React.useState(10);

  const [inputQuery, setInputQuery] = React.useState("");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState("merchantName");
  const [sortOrder, setSortOrder] = React.useState("asc");
  const [delayedRender, setDelayedRender] = React.useState(false);

  React.useEffect(() => {
    dispatch(
      getMerchantList({ pageIndex, pageSize, searchQuery, sortBy, sortOrder }),
    );
  }, [dispatch, pageIndex, pageSize, sortBy, sortOrder, searchQuery]);

  // Debounced search
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchQuery(inputQuery);
    }, 500);
    return () => clearTimeout(timeout);
  }, [inputQuery]);

  // Delayed render for smoother experience
  React.useEffect(() => {
    const timer = setTimeout(() => setDelayedRender(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const columns: ColumnDef<MerchantTypes>[] = [
    {
      header: "S. No.",
      cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
      enableHiding: false,
    },
    {
      accessorKey: "id",
      header: "Merchant ID",
      cell: ({ row }) => (
        <div className="font-mono text-sm text-muted-foreground">
          {row.getValue("id")}
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "merchantName",
      header: "Merchant Name",
      cell: ({ row }) => (
        <div className="font-medium text-foreground hover:text-primary transition-colors cursor-pointer">
          {row.getValue("merchantName") || "N/A"}
        </div>
      ),
    },
    {
      accessorKey: "typeOfBusiness",
      header: "Type of Business",
      cell: ({ row }) => (
        <Badge variant="outline" className="text-xs">
          {row.getValue("typeOfBusiness") || "N/A"}
        </Badge>
      ),
    },
    {
      accessorKey: "address.city",
      header: "City",
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <Building2 className="h-3 w-3 text-muted-foreground" />
          <span>{row.original.address?.city || "N/A"}</span>
        </div>
      ),
    },
    {
      accessorKey: "address.pincode",
      header: "Pin Code",
      cell: ({ row }) => (
        <div className="font-mono text-sm">
          {row.original.address?.pincode || "N/A"}
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => {
        const email = row.getValue("email");
        return typeof email === "string" && email.length > 0 ? (
          <div className="text-primary hover:text-primary/80 transition-colors cursor-pointer">
            {email}
          </div>
        ) : (
          <span className="text-muted-foreground">N/A</span>
        );
      },
    },
    {
      accessorKey: "isVerified",
      header: "Status",
      cell: ({ row }) => {
        const isVerified = row.getValue("isVerified");
        return isVerified ? (
          <Badge variant="default" className="bg-green-500 hover:bg-green-600 transition-colors">
            Verified
          </Badge>
        ) : (
          <Badge variant="secondary" className="text-orange-600 border-orange-200">
            Pending
          </Badge>
        );
      },
    },
  ];

  const filteredData = React.useMemo(() => {
    if (!searchQuery) return list;
    return list.filter((merchant) =>
      merchant.merchantName.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery, list]);

  const table = useReactTable<MerchantTypes>({
    data: filteredData || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    manualPagination: true,
    pageCount: totalPages ?? -1,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination: { pageIndex, pageSize },
    },
  });


  return (
    <ListPageWrapper
      title="Merchants"
      subtitle="Manage and view all registered merchants"
      createHref={ROUTES.MERCHANT.CREATE}
      showInitialLoadingOnly
      createLabel="Add Merchant"
      showSearch={true}
      // onFilterClick={() => { }}
      // showFilters
      onExport={() => { }}
      onRefresh={() => { }}
      showExport
      dropdownSlot={<ColumnVisibilityDropdown table={table} />}
      showRefresh
      showBackButton
      searchPlaceholder="Search merchants..."
      searchValue={inputQuery}
      onSearchChange={setInputQuery}
      isLoading={loading || !delayedRender}
      error={error}
      onRetry={() => dispatch(getMerchantList({ pageIndex, pageSize, searchQuery, sortBy, sortOrder }))}
    >
      <div className="space-y-4">


        {/* Table Display */}
        {table.getRowModel().rows.length > 0 ? (
          <>
            <div className="w-full overflow-x-auto border rounded-lg shadow-sm bg-white">
              <div className="min-w-[900px]">
                <TableComponent table={table} columns={columns} />
              </div>
            </div>

            {/* Enhanced Pagination */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <CommonPaginationControls
                pageIndex={pageIndex}
                totalPages={Math.ceil(filteredData.length / pageSize)}
                onPageChange={(newIndex) => setPageIndex(newIndex)}
              />
              <div className="text-sm text-muted-foreground">
                Page {pageIndex + 1} of {Math.ceil(filteredData.length / pageSize)}
              </div>
            </div>
           
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground rounded-lg  border-gray-300">
            <div className="text-center mb-6">
              <div className="mx-auto h-16 w-16 text-gray-400 mb-4">
                <Building2 className="h-full w-full" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Merchant found</h3>
              <p className="text-sm text-gray-600 max-w-sm">
                {searchQuery ? 'Try adjusting your search terms.' : 'Get started by inviting your first user.'}
              </p>
            </div>
            <Link href={ROUTES.MERCHANT.CREATE}>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Merchant
              </Button>
            </Link>
          </div>
        )}
      </div>
    </ListPageWrapper>
  );
}
