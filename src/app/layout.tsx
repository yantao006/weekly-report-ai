import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 周报生成器 - 一键生成专业工作周报 | WeeklyReport.AI",
  description:
    "输入工作内容，AI 自动生成结构清晰、措辞专业的工作周报。支持中英文，多种风格，程序员/产品经理/运营/市场等10+岗位模板。每天免费使用 3 次。",
  keywords: [
    "周报生成器",
    "AI 周报",
    "工作周报模板",
    "周报怎么写",
    "weekly report generator",
    "AI weekly report",
    "工作总结",
    "周报范文",
  ],
  openGraph: {
    title: "AI 周报生成器 - 30秒生成专业工作周报",
    description: "告别周报焦虑，AI 帮你写出老板满意的周报",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
