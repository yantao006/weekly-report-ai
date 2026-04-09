/**
 * Unified LLM client — provider-agnostic, OpenAI-compatible REST + SSE.
 *
 * Select provider via LLM_PROVIDER env var:
 *
 *   LLM_PROVIDER=openrouter  (default)
 *     OPENROUTER_API_KEY=sk-or-v1-...
 *     LLM_MODEL=anthropic/claude-sonnet-4-5  (or any OpenRouter model slug)
 *
 *   LLM_PROVIDER=doubao
 *     DOUBAO_API_KEY=<Ark API key from console.volcengine.com>
 *     LLM_MODEL=doubao-1-5-pro-32k  (or doubao-pro-32k, doubao-lite-4k …)
 *     DOUBAO_BASE_URL=https://ark.cn-beijing.volces.com/api/v3  (optional override)
 */

interface ProviderConfig {
  baseURL: string;
  apiKey: string;
  extraHeaders?: Record<string, string>;
}

function getProviderConfig(): ProviderConfig {
  const provider = process.env.LLM_PROVIDER ?? "openrouter";

  if (provider === "doubao") {
    const apiKey = process.env.DOUBAO_API_KEY;
    if (!apiKey) throw new Error("DOUBAO_API_KEY is not set");
    return {
      baseURL:
        process.env.DOUBAO_BASE_URL ??
        "https://ark.cn-beijing.volces.com/api/v3",
      apiKey,
    };
  }

  // default: openrouter
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("OPENROUTER_API_KEY is not set");
  return {
    baseURL:
      process.env.OPENROUTER_BASE_URL ?? "https://openrouter.ai/api/v1",
    apiKey,
    extraHeaders: {
      "HTTP-Referer": "https://weeklyreport.ai",
      "X-Title": "AI Weekly Report Generator",
    },
  };
}

const DEFAULT_MODELS: Record<string, string> = {
  openrouter: "anthropic/claude-sonnet-4-5",
  doubao: "doubao-1-5-pro-32k",
};

export function getModel(): string {
  if (process.env.LLM_MODEL) return process.env.LLM_MODEL;
  const provider = process.env.LLM_PROVIDER ?? "openrouter";
  return DEFAULT_MODELS[provider] ?? DEFAULT_MODELS.openrouter;
}

export async function streamChat(
  systemPrompt: string,
  userPrompt: string
): Promise<ReadableStream<Uint8Array>> {
  const { baseURL, apiKey, extraHeaders } = getProviderConfig();
  const model = getModel();

  const response = await fetch(`${baseURL}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...extraHeaders,
    },
    body: JSON.stringify({
      model,
      stream: true,
      max_tokens: 2000,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`LLM API error ${response.status}: ${err}`);
  }

  if (!response.body) throw new Error("No response body from LLM API");

  return response.body;
}
