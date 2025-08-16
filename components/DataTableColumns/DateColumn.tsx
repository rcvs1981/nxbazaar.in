"use client";

import { format } from "date-fns";

interface DateColumnProps {
  row: any;
  accessorKey: string;
}

export default function DateColumn({ row, accessorKey }: DateColumnProps) {
  const rawDate = row.getValue(accessorKey) as string;
  const date = new Date(rawDate);

  // ✅ Use deterministic formatting (same on server + client)
  const formatted = format(date, "yyyy-MM-dd HH:mm"); 

  return <span>{formatted}</span>;
}
