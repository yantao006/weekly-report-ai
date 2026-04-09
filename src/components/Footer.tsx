import Link from "next/link";
import { blogPosts } from "@/lib/blog-data";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-20">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h3 className="font-bold mb-3">📝 AI 周报生成器</h3>
            <p className="text-sm text-gray-500 mb-3">
              告别周报焦虑，30秒生成专业工作周报。
            </p>
            <a
              href="mailto:feedback@weeklyreport.ai"
              className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
            >
              feedback@weeklyreport.ai
            </a>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-sm">功能</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <Link href="/generator" className="hover:text-gray-900">
                  周报生成器
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-gray-900">
                  写作技巧
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-sm">热门文章</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              {blogPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-gray-900 leading-snug line-clamp-1"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-sm">关于</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <Link href="/privacy" className="hover:text-gray-900">
                  隐私政策
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} AI 周报生成器. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
