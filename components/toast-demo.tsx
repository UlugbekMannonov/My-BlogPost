"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export function ToastDemo() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Toast Notifications Demo</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={() => toast.success("Blog post created successfully!")}
          className="w-full"
        >
          Success Toast
        </Button>

        <Button
          onClick={() =>
            toast.error("Failed to upload image. Please try again.")
          }
          variant="destructive"
          className="w-full"
        >
          Error Toast
        </Button>

        <Button
          onClick={() =>
            toast("Image uploaded successfully!", {
              description:
                "Your cover image has been uploaded and is ready to use.",
            })
          }
          variant="outline"
          className="w-full"
        >
          Info Toast
        </Button>

        <Button
          onClick={() =>
            toast.loading("Uploading image...", { duration: 2000 })
          }
          variant="secondary"
          className="w-full"
        >
          Loading Toast
        </Button>
      </CardContent>
    </Card>
  );
}
