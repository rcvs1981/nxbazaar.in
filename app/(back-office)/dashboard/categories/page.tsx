
import { DataTable } from "@/components/data-table/DataTable";
import DataTableToolbar from "@/components/data-table/DataTableToolbar";
import { columns, CategoryRow } from "./columns";
import Link from "next/link";

export default async function CategoriesPage() {
  const data = await getJSON<CategoryRow[]>(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/categories`);


  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Categories</h1>
        <Link href="/categories/new" className="px-4 py-2 rounded bg-black text-white">Add New</Link>
      </div>
     
      <DataTable columns={columns} data={data} />
    </div>
  );
}