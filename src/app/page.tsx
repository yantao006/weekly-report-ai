import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const stats = [
  { value: "10,000+", label: "职场人使用" },
  { value: "8 秒", label: "平均生成时间" },
  { value: "10+", label: "支持岗位" },
  { value: "3 次/天", label: "每日免费" },
];

const features = [
  {
    emoji: "⚡",
    title: "30 秒搞定",
    desc: "输入几句话就能生成完整周报，告别每周五的周报焦虑",
  },
  {
    emoji: "🎯",
    title: "10+ 岗位模板",
    desc: "程序员、产品经理、设计师、运营…每个岗位有专属的表达方式和侧重点",
  },
  {
    emoji: "🌍",
    title: "中英文双语",
    desc: "一键切换中英文，外企员工也能轻松生成 Weekly Report",
  },
  {
    emoji: "📊",
    title: "多种风格",
    desc: "简洁型、详细型、数据驱动型，匹配不同汇报场景",
  },
  {
    emoji: "📋",
    title: "一键复制",
    desc: "生成的周报一键复制，直接粘贴到钉钉、飞书、邮件",
  },
  {
    emoji: "🔒",
    title: "隐私安全",
    desc: "你的工作内容不会被存储或用于训练，生成后即时销毁",
  },
];

const testimonials = [
  {
    name: "陈晨",
    role: "产品经理 · 某互联网大厂",
    avatar: "陈",
    color: "bg-purple-100 text-purple-700",
    content:
      "以前周五下班前都要花半小时写周报，现在两分钟搞定。生成的内容结构清晰，数据逻辑也很完整，改几个数字直接发给老板。",
  },
  {
    name: "李明",
    role: "软件工程师 · 创业公司",
    avatar: "李",
    color: "bg-blue-100 text-blue-700",
    content:
      "程序员写周报最头疼的就是怎么把【修了几个 bug】转化成有意义的表达，这个工具帮我做到了。选软件工程师岗位，生成的语言很专业。",
  },
  {
    name: "王雅琪",
    role: "市场运营 · 电商行业",
    avatar: "王",
    color: "bg-green-100 text-green-700",
    content:
      "用了一周，每天的日报、周报都用这个生成，节省了大量时间。数据驱动风格特别适合我们运营岗，把活动数据都整合进去特别好看。",
  },
];

const faqItems = [
  {
    q: "免费次数用完了怎么办？",
    a: "每天可免费生成 3 次，每天零点重置。",
  },
  {
    q: "我的工作内容会被保存吗？",
    a: "不会。你输入的内容仅用于本次生成，不会被存储、记录或用于任何其他用途。",
  },
  {
    q: "生成的周报质量怎么样？",
    a: "基于最先进的 AI 大模型，生成的周报结构清晰、措辞专业，可以直接使用或稍作修改后提交。",
  },
  {
    q: "支持英文周报吗？",
    a: "支持。可以选择中文或英文输出，英文版本使用地道的商务英语表达。",
  },
  {
    q: "可以生成日报/月报吗？",
    a: "目前主要支持周报生成，日报和月报功能即将上线，敬请期待。",
  },
];

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://weekly-report-ai-ten.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${BASE_URL}/#webapp`,
      name: "AI 周报生成器",
      url: BASE_URL,
      description: "输入工作内容，AI 自动生成结构清晰、措辞专业的工作周报",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "CNY",
        description: "每天免费使用 3 次",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        {/* Hero */}
        <section className="py-20 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
              每天免费使用 3 次 ✨
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              每周五不再焦虑，
              <br />
              <span className="text-blue-600">30 秒生成专业周报</span>
            </h1>
            <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">
              输入你本周做了什么，AI 帮你生成结构清晰、措辞专业的工作周报。
              <br className="hidden md:block" />
              支持 10+ 岗位模板，中英文双语，多种汇报风格。
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                href="/generator"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                开始生成周报 →
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-400">无需注册，直接使用</p>
          </div>
        </section>

        {/* Stats bar */}
        <section className="py-8 px-4 border-y border-gray-100 bg-gray-50">
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold text-blue-600">{s.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demo preview */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">输入几句话，AI 自动润色成专业周报</h2>
            <div className="bg-gray-50 rounded-2xl p-6 md:p-10 border border-gray-200">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    你输入
                  </h3>
                  <div className="bg-white rounded-lg p-4 border border-gray-200 text-sm text-gray-600 leading-relaxed">
                    本周完成了用户登录模块的开发和联调，修了3个线上bug，参加了需求评审会议，还帮新同事做了code review
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    AI 输出
                  </h3>
                  <div className="bg-white rounded-lg p-4 border border-gray-200 text-sm text-gray-600 leading-relaxed">
                    <p className="font-semibold text-gray-800">一、本周工作总结</p>
                    <p className="mt-2">
                      <strong>1. 用户登录模块开发（核心）</strong>
                      <br />
                      完成用户登录模块的全量开发与前后端联调，确保功能稳定上线...
                    </p>
                    <p className="mt-2">
                      <strong>2. 线上问题修复</strong>
                      <br />
                      排查并修复 3 个线上 Bug，保障系统稳定运行...
                    </p>
                    <p className="text-gray-400 mt-2">...更多内容</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 bg-gray-50" id="features">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              为什么选择 AI 周报生成器
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((f) => (
                <div key={f.title} className="text-center p-6 bg-white rounded-xl border border-gray-100">
                  <div className="text-4xl mb-4">{f.emoji}</div>
                  <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="text-gray-500 text-sm">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4">用户怎么说</h2>
            <p className="text-gray-500 text-center mb-10">已帮助 10,000+ 职场人告别周报焦虑</p>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.name} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${t.color}`}>
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{t.name}</div>
                      <div className="text-xs text-gray-400">{t.role}</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 leading-relaxed">
                    &#34;{t.content}&#34;
                  </div>
                  <div className="mt-3 text-yellow-400 text-sm">★★★★★</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Supported roles */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">支持所有岗位</h2>
            <p className="text-gray-500 mb-8">不管你是什么岗位，都能生成专业的工作周报</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "💻 软件工程师",
                "📱 产品经理",
                "🎨 设计师",
                "📣 市场营销",
                "📈 数据分析师",
                "🏢 运营",
                "💰 销售",
                "🧮 财务",
                "👥 人力资源",
                "🔧 通用",
              ].map((role) => (
                <span
                  key={role}
                  className="bg-white border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-700"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-10">常见问题</h2>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <details
                  key={item.q}
                  className="group border border-gray-200 rounded-xl overflow-hidden"
                >
                  <summary className="flex items-center justify-between cursor-pointer font-medium text-gray-800 px-6 py-4 hover:bg-gray-50 transition-colors">
                    {item.q}
                    <span className="text-gray-400 transition-transform duration-200 group-open:rotate-180 shrink-0 ml-4">
                      ▼
                    </span>
                  </summary>
                  <p className="text-gray-500 text-sm px-6 pb-4 leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4">
          <div className="max-w-xl mx-auto text-center bg-blue-50 rounded-2xl p-10">
            <h2 className="text-2xl font-bold mb-4">告别周报焦虑，从现在开始</h2>
            <p className="text-gray-500 mb-6">每天免费 3 次，无需注册</p>
            <Link
              href="/generator"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors"
            >
              开始生成周报 →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
