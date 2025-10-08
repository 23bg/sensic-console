"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Building2 } from "lucide-react";
import { ListPageWrapper } from "@/components/custom/page-wrapper";
import { useAppDispatch, useAppSelector } from "@/hooks/redux.hook";
import { fetchIntegrations } from "@/store/integration.store";

export function IntegrationTable() {
    const dispatch = useAppDispatch();
    const { list, totalCount, loading, error } = useAppSelector(
        (state) => state.integrations
    );

    const [pageIndex, setPageIndex] = useState(0);
    const pageSize = 10;

    useEffect(() => {
        dispatch(fetchIntegrations());
    }, [dispatch, pageIndex]);

    const toggleIntegration = (idx: number) => {
        console.log("Toggle integration at index", idx);
    };

    const totalPages = Math.ceil((totalCount ?? 0) / pageSize);

    return (
        <ListPageWrapper
            title="Integrations"
            subtitle="Manage and view all registered integrations"
            createHref="/integrations/create"
            createLabel="Add Integration"
            isLoading={loading}
            error={error}
            onRetry={() => dispatch(fetchIntegrations())}
            showSearch={false}
            showBackButton
            showExport
            showRefresh
            showInitialLoadingOnly={false}        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {list.length > 0 ? (
                    list.map((integration, idx) => (
                        <Card
                            key={integration.id || idx}
                            className="flex flex-col justify-between p-6 border rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300"
                        >
                            <CardHeader className="flex items-center gap-3 text-lg font-semibold text-indigo-700">
                                <Building2 className="w-6 h-6" />
                                {integration.name || "N/A"}
                            </CardHeader>

                            <CardContent className="mt-2 text-gray-700 text-sm space-y-2">
                                <p>
                                    <span className="font-medium">Email:</span>{" "}
                                    {integration.email || "N/A"}
                                </p>
                                <p>
                                    <span className="font-medium">Role:</span>{" "}
                                    {integration.role || "N/A"}
                                </p>
                            </CardContent>

                            <CardFooter className="mt-4 flex justify-end">
                                <Switch
                                    checked={integration.enabled}
                                    onCheckedChange={() => toggleIntegration(idx)}
                                    aria-label={`Enable or disable ${integration.name}`}
                                />
                            </CardFooter>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full text-center py-16 text-gray-500">
                        No integrations found.
                    </div>
                )}
            </div>

            {/* Pagination Controls */}
            <div className="mt-6 flex justify-center space-x-4">
                <Button
                    onClick={() => setPageIndex((old) => Math.max(old - 1, 0))}
                    disabled={pageIndex === 0 || loading}
                >
                    Previous
                </Button>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    Page {pageIndex + 1} of {totalPages}
                </div>
                <Button
                    onClick={() =>
                        setPageIndex((old) => (old + 1 < totalPages ? old + 1 : old))
                    }
                    disabled={pageIndex + 1 >= totalPages || loading}
                >
                    Next
                </Button>
            </div>
        </ListPageWrapper>
    );
}
