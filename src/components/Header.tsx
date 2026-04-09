import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">📝</span>
          <span className="font-bold text-lg">AI 周报生成器</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="/generator"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            生成周报
          </Link>
          <Link
            href="/blog"
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            写作技巧
          </Link>
          <Link
            href="/generator"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            免费使用
          </Link>
        </nav>
      </div>
    </header>
  );
}
