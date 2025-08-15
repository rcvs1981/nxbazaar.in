"use client";
import * as React from "react";
import { DataTable } from "@/components/data-table/DataTable";
import DataTableToolbar from "@/components/data-table/DataTableToolbar";
import { columns, CategoryRow } from "./columns";

export default function ClientTable({ data }: { data: CategoryRow[] }) {
  const [q, setQ] = React.useState("");
  const filtered = React.useMemo(() => {
    if (!q) return data;
    const s = q.toLowerCase();
    return data.filter((d) => d.title.toLowerCase().includes(s) || d.slug.toLowerCase().includes(s));
  }, [q, data]);

  return (
    <div className="space-y-3">
      <DataTableToolbar onSearch={setQ} />
      <DataTable columns={columns} data={filtered} />
    </div>
  );
}