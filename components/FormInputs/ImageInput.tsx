// components/FormInputs/ImageInput.tsx
import React from "react";

interface ImageInputProps {
  imageUrl: string;
  setImageUrl: React.Dispatch<React.SetStateAction<string>>;
  endpoint: string;
  label: string;
}

export default function ImageInput({
  imageUrl,
  setImageUrl,
  endpoint,
  label,
}: ImageInputProps) {
  // Example usage (adjust if different in your component)
  return (
    <div>
      <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
        {label}
      </label>
      {/* Your upload component here */}
      {/* Example: */}
      <input
        type="file"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            const url = URL.createObjectURL(file);
            setImageUrl(url);
          }
        }}
      />
      {imageUrl && (
        <img src={imageUrl} alt="Preview" className="mt-2 w-32 h-32 rounded" />
      )}
    </div>
  );
}
