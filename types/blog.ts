export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  subtitle?: string;
  image?: string;
  content?: string;
  author: string;
  created_at: string;
  updated_at: string;
}

export interface BlogPostCardProps {
  post: BlogPost;
}

export interface CreateBlogPost {
  title: string;
  subtitle?: string;
  image?: string;
  content?: string;
  author: string;
}

export interface UpdateBlogPost {
  title?: string;
  subtitle?: string;
  image?: string;
  content?: string;
  author?: string;
}
