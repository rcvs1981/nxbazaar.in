

import React from "react";
import Link from "next/link";
import PageHeader from "@/components/backoffice/PageHeader";
import { DataTable } from "@/components/data-table-components/DataTable";
import { getData } from "@/lib/getData";
import { columns } from "./columns";

// Category type (adjust according to your DB schema)
export interface Category {
  id: string;
  title: string;
  slug: string;
  imageUrl?: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export default async function Page() {
 const categories = await getData<Category>("categories");

  return (
     <div>
      {/* Header */}
      <PageHeader
        heading="Categories"
        href="/dashboard/categories/new"
        linkTitle="Add Category"
      />

      <div className="py-0">
        <DataTable data={categories} columns={columns} />
      </div>
    </div>
  );
}
