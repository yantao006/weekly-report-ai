import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "周报写作技巧 & 模板",
  description: "工作周报写作技巧、模板大全、各岗位周报范文，助你写出专业工作周报。",
  alternates: { canonical: "/blog" },
};

const categoryColors: Record<string, string> = {
  写作技巧: "bg-blue-100 text-blue-700",
  模板: "bg-green-100 text-green-700",
  岗位指南: "bg-purple-100 text-purple-700",
};

// A deterministic gradient per slug for the cover block
function slugToGradient(slug: string) {
  const gradients = [
    "from-blue-400 to-blue-600",
    "from-purple-400 to-purple-600",
    "from-green-400 to-green-600",
    "from-orange-400 to-orange-600",
    "from-pink-400 to-pink-600",
  ];
  let hash = 0;
  for (const c of slug) hash = (hash * 31 + c.charCodeAt(0)) & 0xffff;
  return gradients[hash % gradients.length];
}

export default function BlogListPage() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-2">周报写作技巧 &amp; 模板</h1>
        <p className="text-gray-500 mb-10">
          实用的工作周报写作指南，帮你写出领导满意的周报
        </p>

        <div className="space-y-6">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Cover strip */}
              <div className={`h-2 bg-gradient-to-r ${slugToGradient(post.slug)}`} />

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[post.category] ?? "bg-gray-100 text-gray-600"}`}>
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">
                    {post.readingTime} 分钟阅读
                  </span>
                  <span className="text-xs text-gray-300">·</span>
                  <span className="text-xs text-gray-400">
                    {post.updatedAt ?? post.date}
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h2 className="text-xl font-semibold hover:text-blue-600 transition-colors mb-2 leading-snug">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {post.description}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  阅读全文 →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 bg-blue-50 rounded-xl p-6 text-center">
          <p className="font-semibold mb-2">学完技巧，立即实践</p>
          <p className="text-sm text-gray-500 mb-4">用 AI 一键生成你的专业周报</p>
          <Link
            href="/generator"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
          >
            免费试用 AI 周报生成器 →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
