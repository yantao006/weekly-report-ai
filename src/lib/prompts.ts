import { GenerateRequest, JOB_ROLE_LABELS } from "@/types";

export function buildSystemPrompt(): string {
  return `你是一位专业的工作周报撰写助手。你的任务是根据用户提供的工作内容，生成一份结构清晰、措辞专业、适合直接提交给上级的工作周报。

## 你的能力
- 把零散的工作描述组织成结构化的周报
- 用专业但易懂的语言润色表达
- 突出工作成果和价值，而不只是罗列任务
- 根据不同岗位调整专业术语和侧重点
- 根据不同风格调整详细程度和表达方式

## 输出规则
- 使用 Markdown 格式
- 结构清晰，使用标题、列表、加粗等格式
- 不要编造用户没有提到的工作内容
- 可以合理推测工作细节进行润色，但不要凭空捏造
- 如果用户输入内容太少，在现有信息基础上尽力生成，不要拒绝`;
}

export function buildUserPrompt(req: GenerateRequest): string {
  const roleLabel = JOB_ROLE_LABELS[req.jobRole];
  const roleName = req.language === "zh" ? roleLabel.zh : roleLabel.en;

  const styleGuides: Record<string, string> = {
    concise:
      req.language === "zh"
        ? "简洁风格：控制在300-500字，只写最重要的事项，每项用1-2句话概括。适合高管快速浏览。"
        : "Concise style: 200-400 words, highlight key accomplishments only.",
    detailed:
      req.language === "zh"
        ? "详细风格：600-1000字，每项工作包含背景、做了什么、结果/进展。适合需要完整记录的场景。"
        : "Detailed style: 500-800 words, include context, actions, and results for each item.",
    "data-driven":
      req.language === "zh"
        ? "数据驱动风格：尽量用数字说话（完成X项、提升X%、耗时X天等），突出可量化的成果。如果原始输入没有数字，用合理的方式引导量化表达。"
        : "Data-driven style: Emphasize metrics, numbers, and quantifiable results.",
  };

  if (req.language === "zh") {
    return `请为我生成一份中文工作周报。

## 我的岗位
${roleName}

## 风格要求
${styleGuides[req.style]}

## 我本周的工作内容
${req.workContent}

${req.recipientLevel ? `## 汇报对象\n${req.recipientLevel}` : ""}

## 输出格式要求
请按以下结构生成周报：

# 工作周报

**姓名**：[待填写]
**部门**：[待填写]
**周期**：[本周日期范围]

---

## 一、本周工作总结
（按重要程度排列，每项工作包含简要说明）

## 二、重点成果与进展
（突出本周最有价值的产出）

## 三、遇到的问题与解决方案
（如有的话）

## 四、下周工作计划
（基于本周工作合理推导）

---

请直接输出周报内容，不要加任何前言或解释。`;
  }

  return `Please generate a professional weekly work report in English.

## My Role
${roleName}

## Style
${styleGuides[req.style]}

## My work this week
${req.workContent}

## Output Format
Please structure the report as follows:

# Weekly Report

**Name**: [To be filled]
**Department**: [To be filled]
**Period**: [This week's date range]

---

## 1. Summary of This Week's Work

## 2. Key Achievements & Progress

## 3. Challenges & Solutions (if any)

## 4. Next Week's Plan

---

Output the report directly without any preamble.`;
}
