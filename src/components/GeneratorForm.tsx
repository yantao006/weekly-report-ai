"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import CopyButton from "./CopyButton";
import {
  GenerateRequest,
  JobRole,
  ReportLanguage,
  ReportStyle,
  JOB_ROLE_LABELS,
  REPORT_STYLE_LABELS,
} from "@/types";

export default function GeneratorForm() {
  const [workContent, setWorkContent] = useState("");
  const [jobRole, setJobRole] = useState<JobRole>("software-engineer");
  const [language, setLanguage] = useState<ReportLanguage>("zh");
  const [style, setStyle] = useState<ReportStyle>("concise");

  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState("");
  const [rawOutput, setRawOutput] = useState("");
  const [error, setError] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);

  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/check-limit")
      .then((r) => r.json())
      .then((data) => setRemaining(data.remaining))
      .catch(() => {});
  }, []);

  const handleGenerate = async () => {
    if (!workContent.trim()) {
      setError("请输入本周的工作内容");
      return;
    }
    if (workContent.trim().length < 10) {
      setError("请至少输入 10 个字的工作内容");
      return;
    }

    setError("");
    setOutput("");
    setRawOutput("");
    setIsGenerating(true);

    try {
      const body: GenerateRequest = {
        workContent: workContent.trim(),
        jobRole,
        language,
        style,
      };

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.status === 429) {
        const data = await res.json();
        setError(data.message || "今日免费次数已用完");
        setIsGenerating(false);
        return;
      }

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "生成失败，请重试");
        setIsGenerating(false);
        return;
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      if (!reader) {
        setError("连接失败，请重试");
        setIsGenerating(false);
        return;
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.type === "meta") {
                setRemaining(data.remaining);
              } else if (data.type === "text") {
                fullText += data.content;
                setOutput(fullText);
                setRawOutput(fullText);
              } else if (data.type === "error") {
                setError(data.message);
              }
            } catch {
              // ignore parse errors
            }
          }
        }
      }

      outputRef.current?.scrollIntoView({ behavior: "smooth" });
    } catch {
      setError("网络错误，请检查网络后重试");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Input section */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            📝 本周工作内容
          </label>
          <textarea
            value={workContent}
            onChange={(e) => setWorkContent(e.target.value)}
            placeholder={
              "例如：\n1. 完成了用户登录模块的开发和联调\n2. 修复了3个线上bug\n3. 参加了Q3需求评审会议\n4. 帮新同事做了code review\n\n（写得越详细，生成质量越高）"
            }
            rows={6}
            maxLength={5000}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-y text-sm leading-relaxed"
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-400">
              提示：可以用简短的关键词，AI 会帮你扩展润色
            </span>
            <span className="text-xs text-gray-400">
              {workContent.length}/5000
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              💼 岗位类型
            </label>
            <select
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value as JobRole)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              {Object.entries(JOB_ROLE_LABELS).map(([value, labels]) => (
                <option key={value} value={value}>
                  {labels.zh}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              🌍 语言
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as ReportLanguage)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="zh">中文</option>
              <option value="en">English</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              🎨 风格
            </label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value as ReportStyle)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              {Object.entries(REPORT_STYLE_LABELS).map(([value, labels]) => (
                <option key={value} value={value}>
                  {labels.zh}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="flex items-center justify-between">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`px-8 py-3 rounded-lg text-white font-medium transition-all ${
              isGenerating
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200"
            }`}
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                AI 正在生成...
              </span>
            ) : (
              "✨ 生成周报"
            )}
          </button>

          {remaining !== null && (
            <span className="text-sm text-gray-400">
              今日剩余 {remaining} 次免费生成
            </span>
          )}
        </div>
      </div>

      {/* Output section */}
      {(output || isGenerating) && (
        <div
          ref={outputRef}
          className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800">📄 生成结果</h2>
            {output && !isGenerating && <CopyButton text={rawOutput} />}
          </div>

          <div
            className={`markdown-output prose prose-sm max-w-none ${
              isGenerating ? "typing-cursor" : ""
            }`}
          >
            <ReactMarkdown>{output}</ReactMarkdown>
          </div>

          {!isGenerating && output && (
            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
              <p className="text-xs text-gray-400">
                💡 提示：可以复制后在钉钉/飞书/邮件中稍作修改后使用
              </p>
              <CopyButton text={rawOutput} />
            </div>
          )}
        </div>
      )}

      {/* Empty state */}
      {!output && !isGenerating && (
        <div className="text-center py-10 text-gray-400">
          <p className="text-4xl mb-3">✍️</p>
          <p>在上方输入你本周的工作内容，点击生成按钮</p>
          <p className="text-sm mt-1">AI 会在 10 秒内为你生成专业周报</p>
        </div>
      )}
    </div>
  );
}
