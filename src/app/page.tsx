"use client";
import {
  DataTable,
  DataTableColumnHeader,
  DataTableColumnToggle,
  DataTableContent,
  DataTableFloatingToolbar,
  DataTablePagination,
  DataTableSearch,
  DataTableToolbar,
} from "@/components/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { IconFlask, IconPlus, IconTool } from "@tabler/icons-react";
import {
  Column,
  ColumnDef,
  PaginationState,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";
import React from "react";
import { toast } from "sonner";

type RowData = {
  id: string;
  date: string;
  veh: string;
  drv: string;
  vendor: string;
  mat: string;
  proj: string;
  tare: string | null;
  gross: string | null;
  net: string | null;
  status: string;
  amt: number;
  moisture: number;
};

const rows: RowData[] = [
  {
    id: "WB-2024-0341",
    date: "2024-02-22",
    veh: "GJ-03-AB-1234",
    drv: "Mohan Patel",
    vendor: "Balaji Steel",
    mat: "TMT Steel Fe500D",
    proj: "SHT-A",
    tare: "10.080",
    gross: "22.580",
    net: "12.500",
    status: "completed",
    amt: 687500,
    moisture: 0,
  },
  {
    id: "WB-2024-0342",
    date: "2024-02-22",
    veh: "GJ-15-CD-5678",
    drv: "Suresh Kumar",
    vendor: "Shree Sand",
    mat: "River Sand",
    proj: "IP-P2",
    tare: "8.200",
    gross: null,
    net: null,
    status: "tare_recorded",
    amt: 0,
    moisture: 2.5,
  },
  {
    id: "WB-2024-0343",
    date: "2024-02-22",
    veh: "GJ-07-MN-2211",
    drv: "Ramesh Yadav",
    vendor: "Vijay Aggregates",
    mat: "Aggregate 20mm",
    proj: "SHT-A",
    tare: null,
    gross: null,
    net: null,
    status: "pending",
    amt: 0,
    moisture: 0,
  },
  {
    id: "WB-2024-0340",
    date: "2024-02-21",
    veh: "GJ-01-EF-9012",
    drv: "Deepak Singh",
    vendor: "Ultratech",
    mat: "OPC Cement",
    proj: "GVV-01",
    tare: "7.500",
    gross: "15.200",
    net: "7.700",
    status: "completed",
    amt: 277200,
    moisture: 0,
  },
  {
    id: "WB-2024-0341",
    date: "2024-02-22",
    veh: "GJ-03-AB-1234",
    drv: "Mohan Patel",
    vendor: "Balaji Steel",
    mat: "TMT Steel Fe500D",
    proj: "SHT-A",
    tare: "10.080",
    gross: "22.580",
    net: "12.500",
    status: "completed",
    amt: 687500,
    moisture: 0,
  },
  {
    id: "WB-2024-0342",
    date: "2024-02-22",
    veh: "GJ-15-CD-5678",
    drv: "Suresh Kumar",
    vendor: "Shree Sand",
    mat: "River Sand",
    proj: "IP-P2",
    tare: "8.200",
    gross: null,
    net: null,
    status: "tare_recorded",
    amt: 0,
    moisture: 2.5,
  },
  {
    id: "WB-2024-0343",
    date: "2024-02-22",
    veh: "GJ-07-MN-2211",
    drv: "Ramesh Yadav",
    vendor: "Vijay Aggregates",
    mat: "Aggregate 20mm",
    proj: "SHT-A",
    tare: null,
    gross: null,
    net: null,
    status: "pending",
    amt: 0,
    moisture: 0,
  },
  {
    id: "WB-2024-0340",
    date: "2024-02-21",
    veh: "GJ-01-EF-9012",
    drv: "Deepak Singh",
    vendor: "Ultratech",
    mat: "OPC Cement",
    proj: "GVV-01",
    tare: "7.500",
    gross: "15.200",
    net: "7.700",
    status: "completed",
    amt: 277200,
    moisture: 0,
  },
  {
    id: "WB-2024-0341",
    date: "2024-02-22",
    veh: "GJ-03-AB-1234",
    drv: "Mohan Patel",
    vendor: "Balaji Steel",
    mat: "TMT Steel Fe500D",
    proj: "SHT-A",
    tare: "10.080",
    gross: "22.580",
    net: "12.500",
    status: "completed",
    amt: 687500,
    moisture: 0,
  },
  {
    id: "WB-2024-0342",
    date: "2024-02-22",
    veh: "GJ-15-CD-5678",
    drv: "Suresh Kumar",
    vendor: "Shree Sand",
    mat: "River Sand",
    proj: "IP-P2",
    tare: "8.200",
    gross: null,
    net: null,
    status: "tare_recorded",
    amt: 0,
    moisture: 2.5,
  },
  {
    id: "WB-2024-0343",
    date: "2024-02-22",
    veh: "GJ-07-MN-2211",
    drv: "Ramesh Yadav",
    vendor: "Vijay Aggregates",
    mat: "Aggregate 20mm",
    proj: "SHT-A",
    tare: null,
    gross: null,
    net: null,
    status: "pending",
    amt: 0,
    moisture: 0,
  },
  {
    id: "WB-2024-0340",
    date: "2024-02-21",
    veh: "GJ-01-EF-9012",
    drv: "Deepak Singh",
    vendor: "Ultratech",
    mat: "OPC Cement",
    proj: "GVV-01",
    tare: "7.500",
    gross: "15.200",
    net: "7.700",
    status: "completed",
    amt: 277200,
    moisture: 0,
  },
  {
    id: "WB-2024-0341",
    date: "2024-02-22",
    veh: "GJ-03-AB-1234",
    drv: "Mohan Patel",
    vendor: "Balaji Steel",
    mat: "TMT Steel Fe500D",
    proj: "SHT-A",
    tare: "10.080",
    gross: "22.580",
    net: "12.500",
    status: "completed",
    amt: 687500,
    moisture: 0,
  },
  {
    id: "WB-2024-0342",
    date: "2024-02-22",
    veh: "GJ-15-CD-5678",
    drv: "Suresh Kumar",
    vendor: "Shree Sand",
    mat: "River Sand",
    proj: "IP-P2",
    tare: "8.200",
    gross: null,
    net: null,
    status: "tare_recorded",
    amt: 0,
    moisture: 2.5,
  },
  {
    id: "WB-2024-0343",
    date: "2024-02-22",
    veh: "GJ-07-MN-2211",
    drv: "Ramesh Yadav",
    vendor: "Vijay Aggregates",
    mat: "Aggregate 20mm",
    proj: "SHT-A",
    tare: null,
    gross: null,
    net: null,
    status: "pending",
    amt: 0,
    moisture: 0,
  },
  {
    id: "WB-2024-0340",
    date: "2024-02-21",
    veh: "GJ-01-EF-9012",
    drv: "Deepak Singh",
    vendor: "Ultratech",
    mat: "OPC Cement",
    proj: "GVV-01",
    tare: "7.500",
    gross: "15.200",
    net: "7.700",
    status: "completed",
    amt: 277200,
    moisture: 0,
  },
  {
    id: "WB-2024-0341",
    date: "2024-02-22",
    veh: "GJ-03-AB-1234",
    drv: "Mohan Patel",
    vendor: "Balaji Steel",
    mat: "TMT Steel Fe500D",
    proj: "SHT-A",
    tare: "10.080",
    gross: "22.580",
    net: "12.500",
    status: "completed",
    amt: 687500,
    moisture: 0,
  },
  {
    id: "WB-2024-0342",
    date: "2024-02-22",
    veh: "GJ-15-CD-5678",
    drv: "Suresh Kumar",
    vendor: "Shree Sand",
    mat: "River Sand",
    proj: "IP-P2",
    tare: "8.200",
    gross: null,
    net: null,
    status: "tare_recorded",
    amt: 0,
    moisture: 2.5,
  },
  {
    id: "WB-2024-0343",
    date: "2024-02-22",
    veh: "GJ-07-MN-2211",
    drv: "Ramesh Yadav",
    vendor: "Vijay Aggregates",
    mat: "Aggregate 20mm",
    proj: "SHT-A",
    tare: null,
    gross: null,
    net: null,
    status: "pending",
    amt: 0,
    moisture: 0,
  },
  {
    id: "WB-2024-0340",
    date: "2024-02-21",
    veh: "GJ-01-EF-9012",
    drv: "Deepak Singh",
    vendor: "Ultratech",
    mat: "OPC Cement",
    proj: "GVV-01",
    tare: "7.500",
    gross: "15.200",
    net: "7.700",
    status: "completed",
    amt: 277200,
    moisture: 0,
  },
];

function renderSortableHeader<TData>(
  column: Column<TData, unknown>,
  title: string,
  className?: string
) {
  return (
    <div className={cn("flex", className)}>
      <DataTableColumnHeader
        column={column}
        title={title}
        className={className}
      />
    </div>
  );
}

function formatDate(s: string) {
  if (!s) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "2-digit",
      timeZone: "Asia/Kolkata",
    }).format(new Date(s));
  } catch {
    return s;
  }
}

const columns: ColumnDef<RowData>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => renderSortableHeader(column, "Ticket No."),
    cell: ({ row }) => (
      <span className="font-mono text-xs text-(--cy)">{row.original.id}</span>
    ),
  },
  {
    accessorKey: "date",
    header: ({ column }) => renderSortableHeader(column, "Date"),
    cell: ({ row }) => (
      <span className="text-muted-foreground font-mono text-xs">
        {formatDate(row.original.date)}
      </span>
    ),
  },
  {
    accessorKey: "veh",
    header: ({ column }) => renderSortableHeader(column, "Vehicle"),
    cell: ({ row }) => (
      <span className="font-mono text-xs">{row.original.veh}</span>
    ),
  },
  {
    accessorKey: "drv",
    header: ({ column }) => renderSortableHeader(column, "Driver"),
    cell: ({ row }) => <span className="text-sm">{row.original.drv}</span>,
  },
  {
    accessorKey: "vendor",
    header: ({ column }) => renderSortableHeader(column, "Vendor"),
    cell: ({ row }) => (
      <span className="text-sm font-medium">{row.original.vendor}</span>
    ),
  },
  {
    accessorKey: "mat",
    header: ({ column }) => renderSortableHeader(column, "Material"),
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <span className="text-sm">{row.original.mat}</span>
        {row.original.moisture > 0 ? (
          <span className="text-[10px] text-(--or)">{`\u{1F4A7}${row.original.moisture}%`}</span>
        ) : null}
      </div>
    ),
  },
  {
    accessorKey: "proj",
    header: ({ column }) => renderSortableHeader(column, "Project"),
    cell: ({ row }) => (
      <span className="font-mono text-xs text-(--pu)">{row.original.proj}</span>
    ),
  },
  {
    id: "tare",
    accessorFn: (row) => (row.tare ? Number.parseFloat(row.tare) : -1),
    header: ({ column }) =>
      renderSortableHeader(column, "Tare (T)", "justify-end"),
    cell: ({ row }) => (
      <div className="text-right font-mono text-xs">{row.original.tare}</div>
    ),
  },
  {
    id: "gross",
    accessorFn: (row) => (row.gross ? Number.parseFloat(row.gross) : -1),
    header: ({ column }) =>
      renderSortableHeader(column, "Gross (T)", "justify-end"),
    cell: ({ row }) => (
      <div className="text-right font-mono text-xs">{row.original.gross}</div>
    ),
  },
  {
    id: "net",
    accessorFn: (row) => (row.net ? Number.parseFloat(row.net) : -1),
    header: ({ column }) =>
      renderSortableHeader(column, "Net (T)", "justify-end"),
    cell: ({ row }) => (
      <div className="text-right font-mono text-xs">{row.original.net}</div>
    ),
  },
  {
    accessorKey: "amt",
    header: ({ column }) =>
      renderSortableHeader(column, "Amount", "justify-end"),
    cell: ({ row }) => (
      <div className="text-right">
        <span className="text-muted-foreground">{row.original.amt}</span>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: ({ column }) => renderSortableHeader(column, "Status"),
    cell: ({ row }) => (
      <div className="flex justify-center">
        <Badge> {row.original.status}</Badge>
      </div>
    ),
  },
];

export default function Home() {
  const [searchInput, setSearchInput] = React.useState("");
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    resetToFirstPage();
  };

  const resetToFirstPage = () => {
    setPagination((current) => ({ ...current, pageIndex: 0 }));
  };

  return (
    <div className="flex flex-col min-h-dvh py-10 flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <DataTable
        data={rows}
        columns={columns}
        search={{ enabled: true, mode: "global" }}
        rowSelection={{ enabled: true }}
        state={{
          searchValue: searchInput,
          pagination,
          columnVisibility,
          sorting,
        }}
        onStateChange={{
          onPaginationChange: setPagination,
          onColumnVisibilityChange: setColumnVisibility,
          onSortingChange: setSorting,
          onSearchValueChange: handleSearchChange,
        }}
      >
        <DataTableToolbar>
          <DataTableSearch placeholder="Search weighbridge records..." />
          <div className="flex-1" />
          <Button>
            <IconPlus /> New Entry
          </Button>
          <DataTableColumnToggle />
        </DataTableToolbar>
        <DataTableContent />
        <DataTableFloatingToolbar
          actions={[
            {
              label: "Dummy Action",
              icon: <IconTool className="size-4" />,
              onClick: () => toast.warning("Dummy action triggered!"),
            },
            {
              label: "Another Dummy",
              icon: <IconFlask className="size-4" />,
              onClick: () => toast.warning("Another dummy action!"),
            },
          ]}
        />

        <DataTablePagination
          pageSizeOptions={[10, 20, 50]}
          showRowSelectionCount={false}
          showPageSizeSelector
        />
      </DataTable>
    </div>
  );
}
