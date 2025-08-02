import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
      <FileQuestion className="h-16 w-16 text-gray-400 mb-4" />
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Blog Post Not Found
      </h2>
      <p className="text-gray-600 mb-6 max-w-md">
        The blog post you&apos;re looking for doesn&apos;t exist or may have
        been deleted.
      </p>
      <div className="flex gap-4">
        <Link href="/dashboard/blogs">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blogs
          </Button>
        </Link>
        <Link href="/dashboard/blogs/new">
          <Button>Create New Post</Button>
        </Link>
      </div>
    </div>
  );
}
