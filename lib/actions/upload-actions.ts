"use server";

import { createClient } from "@/lib/supabase/server";
import { v4 as uuidv4 } from "uuid";

export async function uploadBlogImage(formData: FormData) {
  const supabase = await createClient();
  const file = formData.get("file") as File;

  if (!file) {
    throw new Error("No file provided");
  }

  // Validate file type
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    throw new Error(
      "Invalid file type. Please upload JPG, PNG, or WebP images."
    );
  }

  // Validate file size (max 5MB)
  const maxSize = 5 * 1024 * 1024; // 5MB in bytes
  if (file.size > maxSize) {
    throw new Error("File too large. Please upload images smaller than 5MB.");
  }

  // Generate unique filename
  const fileExtension = file.name.split(".").pop();
  const fileName = `${uuidv4()}.${fileExtension}`;
  const filePath = `blog-images/${fileName}`;

  // Make sure the file is a valid Blob
  if (!(file instanceof Blob)) {
    throw new Error("Invalid file type");
  }

  const { data, error } = await supabase.storage
    .from("blog-images")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    console.error("Upload error:", error.message);
    throw new Error("Failed to upload image. Please try again.");
  }

  console.log("Upload successful:", data);


  // Get public URL
  const { data: publicUrlData } = supabase.storage
    .from("blog-images")
    .getPublicUrl(filePath);

  return {
    path: data.path,
    url: publicUrlData.publicUrl,
    fileName: fileName,
  };
}

export async function deleteBlogImage(filePath: string) {
  const supabase = await createClient();

  const { error } = await supabase.storage
    .from("blog-images")
    .remove([filePath]);

  if (error) {
    console.error("Delete error:", error);
    throw new Error("Failed to delete image");
  }

  return { success: true };
}
