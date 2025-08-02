"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Edit2, Eye, Trash2, User } from "lucide-react";
import { BlogPostCardProps } from "@/types/blog";
import Link from "next/link";
import { deleteBlogPost } from "@/lib/actions/blog-actions";
import { toast } from "sonner";

export default function BlogPostCard({ post }: BlogPostCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getExcerpt = (content?: string) => {
    if (!content) return "No content available";
    // Strip HTML tags and limit to 150 characters
    const plainText = content.replace(/<[^>]*>/g, "");
    return plainText.length > 150
      ? plainText.substring(0, 150) + "..."
      : plainText;
  };

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      try {
        await deleteBlogPost(post.id);
        toast.success("Blog post deleted successfully!");
      } catch (error) {
        console.error("Error deleting blog post:", error);
        const errorMessage =
          error instanceof Error ? error.message : "Failed to delete blog post";
        toast.error(errorMessage);
      }
    }
  };

  return (
    <Card className="group hover:shadow-md transition-shadow duration-200">
      {post.image && (
        <div className="w-full h-48 overflow-hidden rounded-t-lg bg-gray-100">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = `
                  <div class="flex items-center justify-center h-full bg-gray-100 text-gray-400">
                    <div class="text-center">
                      <svg class="mx-auto h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p class="mt-1 text-xs">No image</p>
                    </div>
                  </div>
                `;
              }
            }}
          />
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg line-clamp-2 group-hover:text-blue-600 transition-colors">
              {post.title}
            </CardTitle>
            {post.subtitle && (
              <p className="text-sm text-gray-600 mt-1 line-clamp-1">
                {post.subtitle}
              </p>
            )}
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
              <div className="flex items-center">
                <User className="mr-1 h-3 w-3" />
                {post.author}
              </div>
              <div className="flex items-center">
                <Calendar className="mr-1 h-3 w-3" />
                {formatDate(post.created_at)}
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <CardDescription className="line-clamp-3 mb-4">
          {getExcerpt(post.content)}
        </CardDescription>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link href={`/blog/${post.slug}`}>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Eye className="h-3 w-3 mr-1" />
                View
              </Button>
            </Link>
            <Link href={`/dashboard/blogs/edit/${post.id}`}>
              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Edit2 className="h-3 w-3 mr-1" />
                Edit
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2 text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={handleDelete}
            >
              <Trash2 className="h-3 w-3 mr-1" />
              Delete
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
