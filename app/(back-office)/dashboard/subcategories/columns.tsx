"use client";
import { ColumnDef } from "@tanstack/react-table";

export type SubCategoryRow = {
  id: string;
  title: string;
  slug: string;
  category: { id: string; title: string };
  isActive: boolean;
  createdAt: string;
};

export const columns: ColumnDef<SubCategoryRow>[] = [
  { accessorKey: "title", header: "Title" },
  { accessorKey: "slug", header: "Slug" },
  {
    accessorKey: "category.title",
    header: "Category",
    cell: ({ row }) => row.original.category?.title ?? "-",
  },
  {
    accessorKey: "isActive",
    header: "Status",
    cell: ({ row }) => (
      <span className={row.original.isActive ? "text-green-600" : "text-red-600"}>
        {row.original.isActive ? "Active" : "Inactive"}
      </span>
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Date",
    cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString(),
  },
];