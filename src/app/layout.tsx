import type { Metadata } from "next";
import "./globals.css";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://weekly-report-ai-ten.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "AI 周报生成器 - 一键生成专业工作周报",
    template: "%s | AI 周报生成器",
  },
  description:
    "输入工作内容，AI 自动生成结构清晰、措辞专业的工作周报。支持中英文，多种风格，程序员/产品经理/运营/市场等 10+ 岗位模板。每天免费使用 3 次，无需注册。",
  keywords: [
    "周报生成器",
    "AI 周报",
    "工作周报模板",
    "周报怎么写",
    "weekly report generator",
    "AI weekly report",
    "工作总结",
    "周报范文",
    "一键生成周报",
    "周报自动生成",
  ],
  authors: [{ name: "AI 周报生成器" }],
  creator: "AI 周报生成器",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "AI 周报生成器 - 30秒生成专业工作周报",
    description: "告别周报焦虑，输入工作内容，AI 帮你写出老板满意的周报。每天免费 3 次，无需注册。",
    type: "website",
    url: BASE_URL,
    siteName: "AI 周报生成器",
    locale: "zh_CN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI 周报生成器",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI 周报生成器 - 30秒生成专业工作周报",
    description: "告别周报焦虑，输入工作内容，AI 帮你写出老板满意的周报。",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
