"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { makePostRequest, makePutRequest } from "@/lib/apiRequest";
import { UploadButton } from "@uploadthing/react";
import { OurFileRouter } from "@/app/api/uploadthing/core";

const schema = z.object({
  title: z.string().min(2, "टाइटल ज़रूरी है"),
  slug: z.string().min(2, "स्लग ज़रूरी है").regex(/^[a-z0-9-]+$/),
  description: z.string().optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  isActive: z.boolean().optional(), // ⬅ now optional
});

type FormValues = z.infer<typeof schema>; 
export default function CategoryForm({
  defaultValues = {},
  id
}: {
  defaultValues?: Partial<FormValues>;
  id?: string;
}) {
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } =
    useForm<FormValues>({
      resolver: zodResolver(schema),
      defaultValues: {
        title: "",
        slug: "",
        description: "",
        imageUrl: "",
        isActive: defaultValues?.isActive ?? true,
        ...defaultValues,
      }
    });

  // ✅ Define it here
  const onSubmit = async (values: FormValues) => {
    if (id) {
      await makePutRequest(`/api/categories/${id}`, values);
    } else {
      await makePostRequest(`/api/categories`, values);
    }
    window.location.href = "/categories";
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
        <label className="block mb-1">Description</label>
        <textarea className="w-full border rounded px-3 py-2" rows={4} {...register("description")} />
      </div>

      <div className="space-y-2">
        <label className="block">Image</label>
      <UploadButton<OurFileRouter, "categoryImageUploader">
  endpoint="categoryImageUploader"
  onClientUploadComplete={(res) => {
    const url = res?.[0]?.url ?? "";
    setValue("imageUrl", url, { shouldDirty: true, shouldValidate: true });
  }}
  onUploadError={(e) => alert(e.message)}
/>
        <input type="hidden" {...register("imageUrl")} />
        {errors.imageUrl && <p className="text-red-600 text-sm">{errors.imageUrl.message}</p>}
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