# Supabase Storage Setup for Blog Image Uploads

This guide will help you set up Supabase Storage to enable image uploads in your blog system.

## Prerequisites

1. A Supabase project (create one at [supabase.com](https://supabase.com))
2. Environment variables configured in `.env.local`

## Step 1: Configure Environment Variables

Create a `.env.local` file in your project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

Get these values from your Supabase project:

1. Go to [supabase.com](https://supabase.com) → Your Project
2. Settings → API
3. Copy the values to your `.env.local` file

## Step 2: Create Storage Bucket

1. In your Supabase dashboard, go to **Storage**
2. Click **"New bucket"**
3. Set the bucket details:
   - **Name**: `blog-images`
   - **Public bucket**: ✅ **Enabled** (so images can be accessed publicly)
   - **File size limit**: 5MB (optional, for better control)
   - **Allowed MIME types**: `image/jpeg, image/jpg, image/png, image/webp`

## Step 3: Set Storage Policies

Go to **Storage** → **Policies** and create these policies for the `blog-images` bucket:

### Policy 1: Allow Public Read Access

```sql
-- Policy name: "Public read access"
-- Operation: SELECT
-- Target roles: public

CREATE POLICY "Public read access" ON storage.objects
FOR SELECT TO public
USING (bucket_id = 'blog-images');
```

### Policy 2: Allow Authenticated Upload

```sql
-- Policy name: "Allow authenticated upload"
-- Operation: INSERT
-- Target roles: authenticated

CREATE POLICY "Allow authenticated upload" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'blog-images');
```

### Policy 3: Allow Authenticated Delete

```sql
-- Policy name: "Allow authenticated delete"
-- Operation: DELETE
-- Target roles: authenticated

CREATE POLICY "Allow authenticated delete" ON storage.objects
FOR DELETE TO authenticated
USING (bucket_id = 'blog-images');
```

## Step 4: Test the Setup

1. Restart your development server: `pnpm dev`
2. Go to `/dashboard/blogs/new`
3. Try uploading an image using the "Upload Image" tab
4. You should see the image upload successfully and display a preview

## Troubleshooting

### Error: "Failed to upload image"

- Check that your environment variables are correct
- Verify the bucket name is exactly `blog-images`
- Ensure the bucket is set to public
- Check that storage policies are properly configured

### Error: "Project reference in URL is not valid"

- Double-check your `NEXT_PUBLIC_SUPABASE_URL`
- Make sure you're using the correct project URL from Supabase dashboard

### Images not displaying

- Verify the bucket is set to **public**
- Check that the "Public read access" policy is active
- Ensure the image URL format is correct

## Features Included

✅ **Drag & drop upload**  
✅ **File type validation** (JPG, PNG, WebP)  
✅ **File size limit** (5MB)  
✅ **Real-time preview**  
✅ **Error handling**  
✅ **Both URL and upload options**  
✅ **Unique filename generation**  
✅ **Image deletion support**

## Next Steps

Once setup is complete, you can:

- Upload images directly from the blog form
- Still use external URLs if preferred
- Images are automatically optimized and stored securely
- All uploads are authenticated and tied to your Supabase project

Need help? Check the [Supabase Storage Documentation](https://supabase.com/docs/guides/storage).
