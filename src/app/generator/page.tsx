import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GeneratorForm from "@/components/GeneratorForm";

export const metadata: Metadata = {
  title: "AI 周报生成器 - 在线生成工作周报 | 免费使用",
  description:
    "在线 AI 周报生成工具，输入工作内容一键生成专业周报。支持程序员、产品经理、运营等 10+ 岗位，中英文双语。",
  keywords: ["周报生成器", "在线周报", "AI 写周报", "工作周报在线生成"],
};

export default function GeneratorPage() {
  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-3">AI 周报生成器</h1>
          <p className="text-gray-500">
            输入你本周做了什么，AI 帮你生成专业周报
          </p>
        </div>
        <GeneratorForm />
      </main>
      <Footer />
    </>
  );
}
