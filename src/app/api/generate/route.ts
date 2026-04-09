import { NextRequest } from "next/server";
import { GenerateRequest } from "@/types";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/prompts";
import { checkRateLimit } from "@/lib/rate-limit";
import { streamChat, getModel } from "@/lib/llm";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    const { allowed, remaining } = checkRateLimit(ip);
    if (!allowed) {
      return new Response(
        JSON.stringify({
          error: "今日免费次数已用完",
          message: "每天可免费生成 3 次，明天零点重置",
        }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }

    const body: GenerateRequest = await req.json();

    if (!body.workContent || body.workContent.trim().length < 10) {
      return new Response(
        JSON.stringify({ error: "请输入至少 10 个字的工作内容" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (body.workContent.length > 5000) {
      return new Response(
        JSON.stringify({ error: "输入内容不能超过 5000 字" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Get raw SSE stream from LLM provider
    const upstreamStream = await streamChat(
      buildSystemPrompt(),
      buildUserPrompt(body)
    );

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const readable = new ReadableStream<Uint8Array>({
      async start(controller) {
        // Send metadata first
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ type: "meta", remaining, model: getModel() })}\n\n`
          )
        );

        try {
          const reader = upstreamStream.getReader();
          let buffer = "";

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() ?? ""; // keep incomplete last line

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed || trimmed === "data: [DONE]") continue;
              if (!trimmed.startsWith("data: ")) continue;

              try {
                const json = JSON.parse(trimmed.slice(6));
                const text: string =
                  json.choices?.[0]?.delta?.content ?? "";
                if (text) {
                  controller.enqueue(
                    encoder.encode(
                      `data: ${JSON.stringify({ type: "text", content: text })}\n\n`
                    )
                  );
                }
              } catch {
                // skip malformed SSE chunks
              }
            }
          }

          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ type: "done" })}\n\n`)
          );
          controller.close();
        } catch (error) {
          console.error("Stream error:", error);
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ type: "error", message: "生成失败，请重试" })}\n\n`
            )
          );
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("API error:", error);
    return new Response(
      JSON.stringify({ error: "服务器错误，请稍后重试" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
