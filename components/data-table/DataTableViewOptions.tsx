"use client";
import * as React from "react";
import { Column } from "@tanstack/react-table";

export function DataTableViewOptions<TData>({ columns }: { columns: Column<TData, unknown>[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {columns.map((col) => (
        <label key={col.id} className="flex items-center gap-2 text-sm border px-2 py-1 rounded">
          <input type="checkbox" checked={col.getIsVisible()} onChange={col.getToggleVisibilityHandler()} />
          {col.id}
        </label>
      ))}
    </div>
  );
}