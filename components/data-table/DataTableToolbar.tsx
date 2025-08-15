"use client";
import * as React from "react";

export default function DataTableToolbar({ onSearch }: { onSearch: (q: string) => void }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <input placeholder="खोजें..." className="border rounded px-3 py-2 w-72" onChange={(e) => onSearch(e.target.value)} />
    </div>
  );
}