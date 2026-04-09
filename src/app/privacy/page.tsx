import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "隐私政策",
  description: "AI 周报生成器隐私政策——我们如何处理你的数据。",
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">隐私政策</h1>
        <p className="text-sm text-gray-400 mb-10">最后更新：2025年4月</p>

        <div className="prose prose-sm max-w-none text-gray-600 space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">我们收集哪些信息</h2>
            <p>
              我们不要求用户注册账号，也不主动收集姓名、邮箱等个人信息。
              为实现每日免费次数限制，我们会读取请求的 IP 地址，仅存储在服务器内存中，
              每天零点自动清除，不会持久化到任何数据库。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">你的工作内容</h2>
            <p>
              你在生成器中输入的工作内容仅用于本次 AI 生成请求，
              生成完成后不会被存储、记录或用于任何其他目的（包括模型训练）。
              我们的服务器不会保留任何用户输入的正文内容。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">第三方服务</h2>
            <p>
              本站部署在 Vercel 平台，AI 生成功能通过第三方 AI API 实现。
              你的请求内容（工作描述文字）会被传输到 AI 服务提供方进行处理，
              请勿在周报内容中填写高度敏感的商业机密信息。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Cookie</h2>
            <p>
              本站不使用跟踪 Cookie。浏览器本地存储（localStorage）可能被用于前端状态保存，
              不包含任何个人身份信息。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">联系我们</h2>
            <p>
              如有任何隐私相关问题，请发送邮件至{" "}
              <a href="mailto:feedback@weeklyreport.ai" className="text-blue-600 hover:underline">
                feedback@weeklyreport.ai
              </a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
