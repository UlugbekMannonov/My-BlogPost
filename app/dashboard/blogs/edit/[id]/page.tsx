import BlogForm from "@/components/blog-form";
import { getBlogPostById } from "@/lib/actions/blog-actions";
import { notFound } from "next/navigation";

interface EditBlogPageProps {
  params: Promise<{ id: string }>;
}

// Function to validate UUID format
function isValidUUID(uuid: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const { id } = await params;

  // Validate UUID format before making database call
  if (!isValidUUID(id)) {
    notFound();
  }

  try {
    const blog = await getBlogPostById(id);

    if (!blog) {
      notFound();
    }

    return <BlogForm blog={blog} mode="edit" />;
  } catch (error) {
    console.error("Error loading blog post:", error);
    notFound();
  }
}
