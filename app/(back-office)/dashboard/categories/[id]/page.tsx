import { getJSON } from "@/lib/apiRequest";
import CategoryForm from "../CategoryForm";

export default async function EditCategoryPage({ params }: { params: { id: string } }) {
  const item = await getJSON<any>(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/categories/${params.id}`);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Edit Category</h1>
      <CategoryForm id={params.id} defaultValues={item} />
    </div>
  );
}