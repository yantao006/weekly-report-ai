"use client";

import { useState } from "react";

interface Props {
  title: string;
  url: string;
}

export default function ShareButton({ title, url }: Props) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWeibo = () => {
    const weiboUrl = `https://service.weibo.com/share/share.php?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
    window.open(weiboUrl, "_blank", "width=600,height=450");
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={shareWeibo}
        className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
      >
        微博
      </button>
      <button
        onClick={copyLink}
        className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${
          copied
            ? "bg-green-100 text-green-700 border border-green-200"
            : "border border-gray-200 text-gray-600 hover:bg-gray-50"
        }`}
      >
        {copied ? "✅ 已复制链接" : "🔗 复制链接"}
      </button>
    </div>
  );
}
