"use client";

import * as React from "react";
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
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store"; // ✅ make sure RootState & AppDispatch are exported from store

import { Button } from "@/components/ui/button";
import { ListPageWrapper } from "@/components/custom/page-wrapper";
import CommonTableComponent from "@/components/common/common-table-component";
import { getDeviceColumns } from "./device-column";
import { DeviceType } from "@/types/device.type";
import { fetchDevices } from "@/store/device.store";

export function DeviceTable() {
  const dispatch = useDispatch<AppDispatch>();

  // ✅ Redux state
  const { devices: list, loading, error } = useSelector(
    (state: RootState) => state.device
  );

  // Local state for sorting, filtering, pagination, etc.
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({ id: false });
  const [pageIndex, setPageIndex] = React.useState(0);
  const [pageSize] = React.useState(10);
  const [inputQuery, setInputQuery] = React.useState("");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [delayedRender, setDelayedRender] = React.useState(false);

  // ✅ Fetch devices on mount
  React.useEffect(() => {
    dispatch(fetchDevices());
  }, [dispatch]);

  // Debounce search input
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchQuery(inputQuery);
    }, 500);
    return () => clearTimeout(timeout);
  }, [inputQuery]);

  // Delayed render for smoother UX
  React.useEffect(() => {
    const timer = setTimeout(() => setDelayedRender(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // Columns definition for devices
  const columns = getDeviceColumns(pageIndex, pageSize);

  // Filter data locally by searchQuery
  const filteredData = React.useMemo(() => {
    if (!searchQuery) return list;
    return list.filter((device: DeviceType) =>
      device.deviceId?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, list]);

  // Setup TanStack table instance
  const table = useReactTable<DeviceType>({
    data: filteredData || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    manualPagination: true,
    pageCount: Math.ceil(filteredData.length / pageSize),
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      pagination: { pageIndex, pageSize },
    },
  });

  return (
    <ListPageWrapper
      title="Devices"
      subtitle="Manage and view all registered devices"
      createHref="/devices/create"
      createLabel="Add Device"
      showSearch={true}
      searchPlaceholder="Search devices..."
      searchValue={inputQuery}
      onSearchChange={setInputQuery}
      isLoading={loading || !delayedRender}
      error={error}
      onRetry={() => dispatch(fetchDevices())}
      showExport
      showRefresh
      showBackButton
      showInitialLoadingOnly
    >
      <div className="space-y-4">
        {table.getRowModel().rows.length > 0 ? (
          <>
            <div className="w-full overflow-x-auto border rounded-lg shadow-sm">
              <div className="min-w-[700px]">
                <CommonTableComponent table={table} columns={columns} />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-sm text-muted-foreground">
                Page {pageIndex + 1} of {Math.ceil(filteredData.length / pageSize)}
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground rounded-lg">
            <div className="text-center mb-6">
              <div className="mx-auto h-16 w-16 mb-4">
                <Building2 className="h-full w-full" />
              </div>
              <h3 className="text-lg font-medium mb-2">No Devices found</h3>
              <p className="text-sm max-w-sm">
                {searchQuery ? "Try adjusting your search terms." : "Get started by adding a new device."}
              </p>
            </div>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Device
            </Button>
          </div>
        )}
      </div>
    </ListPageWrapper>
  );
}
