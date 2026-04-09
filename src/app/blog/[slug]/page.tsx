import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog-data";
import ShareButton from "@/components/ShareButton";

interface Props {
  params: Promise<{ slug: string }>;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://weekly-report-ai-ten.vercel.app";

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
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const postIndex = blogPosts.findIndex((p) => p.slug === slug);
  if (postIndex === -1) notFound();

  const post = blogPosts[postIndex];
  const prevPost = postIndex > 0 ? blogPosts[postIndex - 1] : null;
  const nextPost = postIndex < blogPosts.length - 1 ? blogPosts[postIndex + 1] : null;
  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updatedAt ?? post.date,
        author: { "@type": "Organization", name: "AI 周报生成器" },
        publisher: { "@type": "Organization", name: "AI 周报生成器", url: BASE_URL },
        url: `${BASE_URL}/blog/${slug}`,
        keywords: post.keywords.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "首页", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "博客", item: `${BASE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: `${BASE_URL}/blog/${slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link href="/" className="hover:text-gray-600">首页</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-gray-600">博客</Link>
          <span>/</span>
          <span className="text-gray-600 truncate max-w-[200px]">{post.title}</span>
        </nav>

        <article>
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
              {post.category}
            </span>
            <span className="text-sm text-gray-400">{post.readingTime} 分钟阅读</span>
            <span className="text-sm text-gray-400">
              更新于 {post.updatedAt ?? post.date}
            </span>
          </div>

          <h1 className="text-3xl font-bold mb-6 leading-tight">{post.title}</h1>

          <div className="markdown-output prose prose-sm max-w-none">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </article>

        {/* Share */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
          <span className="text-sm text-gray-500">觉得有用？分享给同事</span>
          <ShareButton title={post.title} url={`${BASE_URL}/blog/${slug}`} />
        </div>

        {/* Prev / Next */}
        {(prevPost || nextPost) && (
          <div className="mt-8 grid grid-cols-2 gap-4">
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-colors"
              >
                <div className="text-xs text-gray-400 mb-1">← 上一篇</div>
                <div className="text-sm font-medium text-gray-700 line-clamp-2">
                  {prevPost.title}
                </div>
              </Link>
            ) : <div />}
            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-colors text-right"
              >
                <div className="text-xs text-gray-400 mb-1">下一篇 →</div>
                <div className="text-sm font-medium text-gray-700 line-clamp-2">
                  {nextPost.title}
                </div>
              </Link>
            ) : <div />}
          </div>
        )}

        {/* Related posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-10">
            <h3 className="text-lg font-semibold mb-4">相关文章</h3>
            <div className="space-y-3">
              {relatedPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-300 transition-colors"
                >
                  <span className="text-sm font-medium text-gray-700">{p.title}</span>
                  <span className="text-xs text-gray-400 shrink-0 ml-4">{p.readingTime} 分钟</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 bg-blue-50 rounded-xl p-6 text-center">
          <p className="font-semibold mb-2">不想手写周报？让 AI 帮你</p>
          <Link
            href="/generator"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg text-sm mt-2 hover:bg-blue-700 transition-colors"
          >
            免费试用 AI 周报生成器 →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
