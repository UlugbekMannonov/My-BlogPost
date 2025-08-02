-- Storage policies for blog-images bucket
-- Run these commands in your Supabase SQL Editor

-- Policy 1: Allow public read access to images
CREATE POLICY "Public read access for blog images" ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'blog-images');

-- Policy 2: Allow authenticated users to upload images  
CREATE POLICY "Authenticated users can upload blog images" ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'blog-images');

-- Policy 3: Allow authenticated users to delete their images
CREATE POLICY "Authenticated users can delete blog images" ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'blog-images');

-- Policy 4: Allow authenticated users to update images
CREATE POLICY "Authenticated users can update blog images" ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'blog-images')
WITH CHECK (bucket_id = 'blog-images');