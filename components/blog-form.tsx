"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import BlogEditor from "@/components/blog-editor";
import ImageUpload from "@/components/image-upload";
import { createBlogPost, updateBlogPost } from "@/lib/actions/blog-actions";
import { BlogPost } from "@/types/blog";
import { Save, ArrowLeft, Link as LinkIcon, Upload } from "lucide-react";
import { toast } from "sonner";

interface BlogFormProps {
  blog?: BlogPost;
  mode: "create" | "edit";
}

export default function BlogForm({ blog, mode }: BlogFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageMode, setImageMode] = useState<"url" | "upload">("upload");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: blog?.title || "",
    subtitle: blog?.subtitle || "",
    image: blog?.image || "",
    content: blog?.content || "",
    author: blog?.author || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (mode === "create") {
        await createBlogPost(formData);
        toast.success("Blog post created successfully!");
        router.push("/dashboard/blogs");
      } else if (mode === "edit" && blog) {
        await updateBlogPost(blog.id, formData);
        toast.success("Blog post updated successfully!");
        router.push("/dashboard/blogs");
      }
    } catch (error) {
      console.error("Error saving blog post:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Failed to save blog post";
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => router.back()} className="p-2">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-3xl font-bold">
          {mode === "create" ? "Create New Blog Post" : "Edit Blog Post"}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Blog Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                placeholder="Enter blog post title"
                required
              />
            </div>

            <div>
              <Label htmlFor="subtitle">Subtitle</Label>
              <Input
                id="subtitle"
                value={formData.subtitle}
                onChange={(e) => handleInputChange("subtitle", e.target.value)}
                placeholder="Enter blog post subtitle (optional)"
              />
            </div>

            <div>
              <Label htmlFor="author">Author *</Label>
              <Input
                id="author"
                value={formData.author}
                onChange={(e) => handleInputChange("author", e.target.value)}
                placeholder="Enter author name"
                required
              />
            </div>

            <div>
              <Label className="text-base font-medium">Cover Image</Label>

              {/* Tab buttons */}
              <div className="flex gap-2 mt-2">
                <Button
                  type="button"
                  variant={imageMode === "upload" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setImageMode("upload")}
                  className="flex items-center gap-2"
                >
                  <Upload className="h-4 w-4" />
                  Upload Image
                </Button>
                <Button
                  type="button"
                  variant={imageMode === "url" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setImageMode("url")}
                  className="flex items-center gap-2"
                >
                  <LinkIcon className="h-4 w-4" />
                  Use URL
                </Button>
              </div>

              {/* Upload error display */}
              {uploadError && (
                <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-600">
                  {uploadError}
                </div>
              )}

              {/* Content based on selected mode */}
              <div className="mt-4">
                {imageMode === "upload" ? (
                  <ImageUpload
                    value={formData.image}
                    onChange={(url) => {
                      handleInputChange("image", url);
                      setUploadError(null);
                    }}
                    onError={setUploadError}
                  />
                ) : (
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="image">Image URL</Label>
                      <Input
                        id="image"
                        value={formData.image}
                        onChange={(e) =>
                          handleInputChange("image", e.target.value)
                        }
                        placeholder="https://images.unsplash.com/photo-1234567890/sample.jpg"
                        type="url"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Supported: Unsplash, Pixabay, Pexels, or any direct
                        image URL (jpg, png, webp)
                      </p>
                    </div>

                    {/* Sample URL buttons */}
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleInputChange(
                            "image",
                            "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop"
                          )
                        }
                      >
                        Sample 1
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleInputChange(
                            "image",
                            "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=400&fit=crop"
                          )
                        }
                      >
                        Sample 2
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleInputChange(
                            "image",
                            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop"
                          )
                        }
                      >
                        Sample 3
                      </Button>
                      {formData.image && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleInputChange("image", "")}
                        >
                          Clear
                        </Button>
                      )}
                    </div>

                    {/* URL Preview */}
                    {formData.image && imageMode === "url" && (
                      <div className="mt-3">
                        <Label className="text-sm text-gray-600">
                          Preview:
                        </Label>
                        <div className="mt-1 border rounded-lg overflow-hidden">
                          <img
                            src={formData.image}
                            alt="Cover image preview"
                            className="w-full h-48 object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = "none";
                              const errorDiv =
                                target.nextElementSibling as HTMLElement;
                              if (errorDiv) {
                                errorDiv.style.display = "flex";
                              }
                            }}
                            onLoad={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = "block";
                              const errorDiv =
                                target.nextElementSibling as HTMLElement;
                              if (errorDiv) {
                                errorDiv.style.display = "none";
                              }
                            }}
                          />
                          <div
                            className="hidden items-center justify-center h-48 bg-gray-100 text-gray-500"
                            style={{ display: "none" }}
                          >
                            <div className="text-center">
                              <svg
                                className="mx-auto h-12 w-12 text-gray-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <p className="mt-2 text-sm">
                                Failed to load image
                              </p>
                              <p className="text-xs text-gray-400">
                                Please check the URL
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Content</CardTitle>
          </CardHeader>
          <CardContent>
            <BlogEditor
              content={formData.content}
              onChange={(content) => handleInputChange("content", content)}
              placeholder="Start writing your blog post..."
            />
          </CardContent>
        </Card>

        <div className="flex justify-between">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting || !formData.title || !formData.author}
          >
            <Save className="mr-2 h-4 w-4" />
            {isSubmitting
              ? mode === "create"
                ? "Creating..."
                : "Updating..."
              : mode === "create"
              ? "Create Post"
              : "Update Post"}
          </Button>
        </div>
      </form>
    </div>
  );
}
