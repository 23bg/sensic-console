
import { flexRender } from "@tanstack/react-table";


import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";



const CommonTableComponent = ({ table, columns }: any) => {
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
                        className={`px-4 py-3 text-sm ${isIndex ? "text-center font-medium text-muted-foreground" : "text-left"
                          }`}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    );
                  })}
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

export default CommonTableComponent;
