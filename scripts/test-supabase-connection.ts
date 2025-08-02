// Test script to verify Supabase connection and storage setup
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";

// Load environment variables from .env.local
config({ path: ".env.local" });

async function testSupabaseConnection() {
  console.log("🔍 Testing Supabase connection...\n");

  // Check environment variables
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error("❌ Missing environment variables!");
    console.log("Please add these to your .env.local file:");
    console.log("NEXT_PUBLIC_SUPABASE_URL=your_project_url");
    console.log("NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key");
    return;
  }

  console.log("✅ Environment variables found");
  console.log(`📍 URL: ${supabaseUrl}`);
  console.log(`🔑 Anon Key: ${supabaseAnonKey.substring(0, 20)}...`);

  try {
    // Create Supabase client
    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    // Test basic connection
    const { data, error } = await supabase
      .from("blogs")
      .select("count")
      .limit(1);

    if (error && error.code !== "PGRST116") {
      console.error("❌ Database connection failed:", error.message);
      return;
    }

    console.log("✅ Database connection successful");

    // Test storage connection
    const { data: buckets, error: storageError } =
      await supabase.storage.listBuckets();

    if (storageError) {
      console.error("❌ Storage connection failed:", storageError.message);
      return;
    }

    console.log("✅ Storage connection successful");

    // Check if blog-images bucket exists
    const blogImagesBucket = buckets?.find(
      (bucket) => bucket.id === "blog-images"
    );

    if (blogImagesBucket) {
      console.log("✅ blog-images bucket exists");
      console.log(`📊 Bucket details:`, {
        name: blogImagesBucket.name,
        public: blogImagesBucket.public,
        createdAt: blogImagesBucket.created_at,
      });
    } else {
      console.log("❌ blog-images bucket not found");
      console.log(
        "\n📝 Available buckets:",
        buckets?.map((b) => b.name) || "None"
      );
      console.log("\n🔧 To create the bucket, follow these steps:");
      console.log("1. Go to your Supabase dashboard");
      console.log("2. Navigate to Storage");
      console.log('3. Click "New bucket"');
      console.log("4. Name: blog-images");
      console.log("5. Make it public: ✅");
      console.log('6. Click "Create bucket"');
    }
  } catch (error) {
    console.error("❌ Connection test failed:", error);
  }
}

testSupabaseConnection();
