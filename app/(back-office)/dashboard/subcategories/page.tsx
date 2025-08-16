
import { DataTable } from "@/components/data-table-components/DataTable";
import { columns, SubCategoryRow } from "./columns";
import Link from "next/link";

export default async function SubCategoriesPage() {

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Subcategories</h1>
        <Link href="/subcategories/new" className="px-4 py-2 rounded bg-black text-white">Add New</Link>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}