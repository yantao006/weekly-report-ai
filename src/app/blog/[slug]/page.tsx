import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <Link
          href="/blog"
          className="text-sm text-gray-400 hover:text-gray-600 mb-6 inline-block"
        >
          ← 返回文章列表
        </Link>
        <article>
          <h1 className="text-3xl font-bold mb-3">{post.title}</h1>
          <p className="text-sm text-gray-400 mb-8">{post.date}</p>
          <div className="markdown-output prose prose-sm max-w-none">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </article>

        <div className="mt-12 bg-blue-50 rounded-xl p-6 text-center">
          <p className="font-semibold mb-2">不想手写周报？让 AI 帮你</p>
          <Link
            href="/generator"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg text-sm mt-2 hover:bg-blue-700"
          >
            免费试用 AI 周报生成器 →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
