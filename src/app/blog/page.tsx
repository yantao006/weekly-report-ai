import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "周报写作技巧 & 模板 - AI 周报生成器",
  description:
    "工作周报写作技巧、模板大全、各岗位周报范文，助你写出专业工作周报。",
};

export default function BlogListPage() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-2">周报写作技巧 &amp; 模板</h1>
        <p className="text-gray-500 mb-10">
          实用的工作周报写作指南，帮你写出领导满意的周报
        </p>
        <div className="space-y-8">
          {blogPosts.map((post) => (
            <article key={post.slug} className="border-b border-gray-100 pb-8">
              <Link href={`/blog/${post.slug}`}>
                <h2 className="text-xl font-semibold hover:text-blue-600 transition-colors mb-2">
                  {post.title}
                </h2>
              </Link>
              <p className="text-gray-500 text-sm mb-2">{post.description}</p>
              <span className="text-xs text-gray-400">{post.date}</span>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
