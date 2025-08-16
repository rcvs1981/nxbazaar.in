"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { makePostRequest, makePutRequest } from "@/lib/apiRequest";

const schema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  description: z.string().optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  isActive: z.boolean().default(true),
  categoryId: z.string().min(8),
});

type FormValues = z.infer<typeof schema>;

export default function SubCategoryForm({ defaultValues, id, categories }: { defaultValues?: Partial<FormValues>; id?: string; categories: { id: string; title: string }[]; }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      imageUrl: "",
      isActive: true,
      categoryId: categories?.[0]?.id,
      ...defaultValues,
    },
  });

  const onSubmit = async (values: FormValues) => {
    if (id) {
      await makePutRequest(`/api/subcategories/${id}`, values);
    } else {
      await makePostRequest(`/api/subcategories`, values);
    }
    window.location.href = "/subcategories";
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-2xl">
      <div>
        <label className="block mb-1">Title</label>
        <input className="w-full border rounded px-3 py-2" {...register("title")} />
        {errors.title && <p className="text-red-600 text-sm">{errors.title.message}</p>}
      </div>
      <div>
        <label className="block mb-1">Slug</label>
        <input className="w-full border rounded px-3 py-2" {...register("slug")} />
        {errors.slug && <p className="text-red-600 text-sm">{errors.slug.message}</p>}
      </div>
      <div>
        <label className="block mb-1">Category</label>
        <select className="w-full border rounded px-3 py-2" {...register("categoryId")}>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
        {errors.categoryId && <p className="text-red-600 text-sm">{errors.categoryId.message}</p>}
      </div>

      <div className="flex items-center gap-2">
        <input id="isActive" type="checkbox" {...register("isActive")} />
        <label htmlFor="isActive">Active</label>
      </div>

      <button disabled={isSubmitting} className="px-4 py-2 rounded bg-black text-white">
        {id ? "Update" : "Create"}
      </button>
    </form>
  );
}