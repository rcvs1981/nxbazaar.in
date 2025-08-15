"use client";
import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import Link from "next/link";

export type CategoryRow = {
  id: string;
  title: string;
  slug: string;
  imageUrl?: string | null;
  isActive: boolean;
  createdAt: string;
};

export const columns: ColumnDef<CategoryRow>[] = [
  {
    accessorKey: "imageUrl",
    header: "Image",
    cell: ({ row }) => (
      row.original.imageUrl ? (
        <Image src={row.original.imageUrl} alt="img" width={40} height={40} className="rounded object-cover" />
      ) : (
        <div className="h-10 w-10 bg-gray-100 rounded" />
      )
    ),
  },
  { accessorKey: "title", header: "Title" },
  { accessorKey: "slug", header: "Slug" },
  {
    accessorKey: "isActive",
    header: "Status",
    cell: ({ row }) => (
      <span className={row.original.isActive ? "text-green-600" : "text-red-600"}>
        {row.original.isActive ? "Active" : "Inactive"}
      </span>
    ),
    sortingFn: (a, b) => Number(a.original.isActive) - Number(b.original.isActive),
  },
  {
    accessorKey: "createdAt",
    header: () => <span>Date</span>,
    cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString(),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <div className="flex gap-2">
        <Link href={`/categories/${row.original.id}`} className="text-blue-600">Edit</Link>
      </div>
    ),
  },
];