import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog-pages";
import { BLOG_POSTS, getPost } from "@/lib/blog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Bloq — Dumpchik" };
  return {
    title: `${post.title.az} — Dumpchik`,
    description: post.description.az,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  if (!getPost(slug)) notFound();
  return <BlogArticle slug={slug} />;
}
