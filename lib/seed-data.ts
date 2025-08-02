// Utility to create sample blog data for testing
// Run this once your Supabase database is connected

import { createClient } from "./supabase/server";

export async function createSampleBlogPost() {
  const supabase = await createClient();

  const samplePost = {
    title: "Welcome to Your Blog System",
    subtitle:
      "A complete blog management system built with Next.js and Supabase",
    content: `
      <h2>Getting Started</h2>
      <p>This is your new blog management system featuring:</p>
      <ul>
        <li><strong>Rich text editing</strong> with TipTap</li>
        <li><strong>Automatic slug generation</strong> from titles</li>
        <li><strong>Image support</strong> for cover photos</li>
        <li><strong>Full CRUD operations</strong></li>
      </ul>
      <p>You can now create, edit, and delete blog posts with ease!</p>
      <blockquote>
        <p>"The best way to get started is to quit talking and begin doing." - Walt Disney</p>
      </blockquote>
      <h3>What's Next?</h3>
      <p>Try creating your own blog post using the "New Post" button!</p>
    `,
    author: "System Administrator",
    image:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop",
  };

  const { data, error } = await supabase
    .from("blogs")
    .insert([samplePost])
    .select()
    .single();

  if (error) {
    console.error("Error creating sample blog post:", error);
    throw error;
  }

  console.log("Sample blog post created:", data);
  return data;
}
