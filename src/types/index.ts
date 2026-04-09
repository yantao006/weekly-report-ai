export type JobRole =
  | "software-engineer"
  | "product-manager"
  | "designer"
  | "marketing"
  | "operations"
  | "sales"
  | "finance"
  | "hr"
  | "data-analyst"
  | "general";

export type ReportLanguage = "zh" | "en";

export type ReportStyle = "concise" | "detailed" | "data-driven";

export interface GenerateRequest {
  workContent: string;
  jobRole: JobRole;
  language: ReportLanguage;
  style: ReportStyle;
  recipientLevel?: string;
}

export type BlogCategory = "写作技巧" | "模板" | "岗位指南";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  content: string;
  date: string;
  updatedAt?: string;
  keywords: string[];
  category: BlogCategory;
  readingTime: number; // minutes
}

export const JOB_ROLE_LABELS: Record<JobRole, { zh: string; en: string }> = {
  "software-engineer": { zh: "软件工程师/开发", en: "Software Engineer" },
  "product-manager": { zh: "产品经理", en: "Product Manager" },
  "designer": { zh: "设计师", en: "Designer" },
  "marketing": { zh: "市场营销", en: "Marketing" },
  "operations": { zh: "运营", en: "Operations" },
  "sales": { zh: "销售", en: "Sales" },
  "finance": { zh: "财务/金融", en: "Finance" },
  "hr": { zh: "人力资源", en: "Human Resources" },
  "data-analyst": { zh: "数据分析师", en: "Data Analyst" },
  "general": { zh: "通用/其他", en: "General" },
};

export const REPORT_STYLE_LABELS: Record<ReportStyle, { zh: string; en: string }> = {
  "concise": { zh: "简洁型 — 突出重点，适合忙碌的领导", en: "Concise" },
  "detailed": { zh: "详细型 — 完整记录，适合需要留档", en: "Detailed" },
  "data-driven": { zh: "数据驱动型 — 强调指标和成果", en: "Data-driven" },
};
