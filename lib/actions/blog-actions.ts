"use server";

import { createClient } from "@/lib/supabase/server";
import { CreateBlogPost, UpdateBlogPost, BlogPost } from "@/types/blog";
import { revalidatePath } from "next/cache";

export async function createBlogPost(data: CreateBlogPost) {
  const supabase = await createClient();

  const { data: blog, error } = await supabase
    .from("blogs")
    .insert([data])
    .select()
    .single();

  if (error) {
    console.error("Error creating blog post:", error);
    throw new Error("Failed to create blog post");
  }

  revalidatePath("/dashboard/blogs");
  return blog;
}

export async function updateBlogPost(id: string, data: UpdateBlogPost) {
  const supabase = await createClient();

  const { data: blog, error } = await supabase
    .from("blogs")
    .update(data)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error updating blog post:", error);
    throw new Error("Failed to update blog post");
  }

  revalidatePath("/dashboard/blogs");
  revalidatePath(`/blog/${blog.slug}`);
  return blog;
}

export async function deleteBlogPost(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("blogs").delete().eq("id", id);

  if (error) {
    console.error("Error deleting blog post:", error);
    throw new Error("Failed to delete blog post");
  }

  revalidatePath("/dashboard/blogs");
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const supabase = await createClient();

  const { data: blogs, error } = await supabase
    .from("blogs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching blog posts:", error);
    throw new Error("Failed to fetch blog posts");
  }

  return blogs || [];
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  const supabase = await createClient();

  const { data: blog, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null; // Blog post not found
    }
    console.error("Error fetching blog post:", error);
    throw new Error("Failed to fetch blog post");
  }

  return blog;
}

export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  // Validate UUID format
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(id)) {
    return null; // Invalid UUID format
  }

  const supabase = await createClient();

  const { data: blog, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null; // Blog post not found
    }
    if (error.code === "22P02") {
      return null; // Invalid UUID format
    }
    console.error("Error fetching blog post:", error);
    throw new Error("Failed to fetch blog post");
  }

  return blog;
}
