import { useEffect, useState } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Building2 } from "lucide-react";
import { useUserStore } from "@/store/user.store";
import { ListPageWrapper } from "@/components/custom/page-wrapper";

export function IntegrationCardPage() {
  const {
    users: list,
    totalCount,
    loading,
    error,
    fetchUsers,
  } = useUserStore();

  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 10;

  // Fetch users on mount and pageIndex change
  useEffect(() => {
    fetchUsers(pageIndex, pageSize);
  }, [pageIndex, fetchUsers]);

  // Toggle handler example
  const toggleUser = (idx: number) => {
    // Your toggle logic here
    console.log("Toggle user at index", idx);
  };

  const totalPages = Math.ceil((totalCount ?? 0) / pageSize);

  return (
    <ListPageWrapper
      title="Users"
      subtitle="Manage and view all registered users"
      createHref="/users/create"
      createLabel="Add User"
      isLoading={loading}
      error={error}
      onRetry={() => fetchUsers(pageIndex, pageSize)}
      showSearch={false}  // Or true if you want search bar here
      showBackButton
      showExport
      showRefresh
    // Add pagination props or add your own pagination control inside children
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {list.length > 0 ? (
          list.map((user, idx) => (
            <Card
              key={user.id || idx}
              className="flex flex-col justify-between p-6 border rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="flex items-center gap-3 text-lg font-semibold text-indigo-700">
                <Building2 className="w-6 h-6" />
                {user.name || "N/A"}
              </CardHeader>

              <CardContent className="mt-2 text-gray-700 text-sm space-y-2">
                <p>
                  <span className="font-medium">Email:</span> {user.email || "N/A"}
                </p>
                <p>
                  <span className="font-medium">Role:</span> {user.role || "N/A"}
                </p>
              </CardContent>

              <CardFooter className="mt-4 flex justify-end">
                <Switch
                  checked={user.enabled} // Adjust as needed
                  onCheckedChange={() => toggleUser(idx)}
                  aria-label={`Enable or disable ${user.name}`}
                />
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-16 text-gray-500">
            No users found.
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
          onClick={() => setPageIndex((old) => (old + 1 < totalPages ? old + 1 : old))}
          disabled={pageIndex + 1 >= totalPages || loading}
        >
          Next
        </Button>
      </div>
    </ListPageWrapper>
  );
}
