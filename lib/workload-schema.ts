import { z } from "zod";

export const WorkloadSchema = z.object({
  provider: z.enum([
    "OpenAI",
    "Anthropic",
    "Google",
    "Mistral",
    "DeepSeek",
    "Groq",
  ]),

  model: z.string(),

  requests: z.number().positive(),

  inputTokens: z.number().nonnegative(),

  outputTokens: z.number().nonnegative(),

  taskType: z.enum([
    "Chat",
    "Classification / Extraction",
    "Summarization",
    "Code Generation",
    "RAG / Q&A",
    "Agentic",
  ]),

  qualityRequirement: z.enum([
    "Frontier quality required",
    "Good enough quality",
    "Cheapest model works",
  ]),

  repeatedPrefix: z.number().min(0).max(100),

  batchEligible: z.number().min(0).max(100),
});

export type ExtractedWorkload = z.infer<
  typeof WorkloadSchema
>;