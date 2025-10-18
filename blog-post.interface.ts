export interface BlogPostInterface {
  blogPostId: number;
  title: string;
  slug: string;
  subtitle: string;
  image: string;
  blogPostContent: string;
  metaDescription: string;
  metaTitle: string;
  createdAt: Date;
  month: string;
  year: string;
}