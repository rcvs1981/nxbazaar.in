import CategoryForm from "../CategoryForm";

export default function NewCategoryPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Create Category</h1>
      <CategoryForm />
    </div>
  );
}