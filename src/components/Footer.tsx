import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-20">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold mb-3">📝 AI 周报生成器</h3>
            <p className="text-sm text-gray-500">
              告别周报焦虑，30秒生成专业工作周报。
            </p>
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
            <h3 className="font-semibold mb-3 text-sm">相关搜索</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <Link
                  href="/blog/how-to-write-weekly-report"
                  className="hover:text-gray-900"
                >
                  周报怎么写
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/weekly-report-template"
                  className="hover:text-gray-900"
                >
                  周报模板大全
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/programmer-weekly-report"
                  className="hover:text-gray-900"
                >
                  程序员周报范文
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
