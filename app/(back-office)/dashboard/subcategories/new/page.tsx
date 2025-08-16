import { getJSON } from "@/lib/apiRequest";
import SubCategoryForm from "../Sub-CategoryForm";

export default async function NewSubCategoryPage() {
  const categories = await getJSON<{ id: string; title: string }[]>(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/categories`);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Create Subcategory</h1>
      <SubCategoryForm categories={categories} />
    </div>
  );
}