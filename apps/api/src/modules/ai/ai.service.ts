import crypto from "node:crypto";
import OpenAI from "openai";
import { AppError } from "@devunity/utils";
import { getEnv } from "../../config/env";

let client: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  const env = getEnv();

  if (!env.OPENAI_API_KEY) {
    throw new AppError("AI assistant is not configured", 503, "AI_NOT_CONFIGURED");
  }

  if (!client) {
    client = new OpenAI({
      apiKey: env.OPENAI_API_KEY,
    });
  }

  return client;
}

const toolInstructions = {
  assistant:
    "Answer as DevUnity's technical club assistant. Be concise, practical, and focused on university builders.",
  resume:
    "Create a strong technical resume draft with measurable project impact, clean sections, and ATS-friendly wording.",
  "project-ideas":
    "Generate practical project ideas with problem statement, architecture, stack, milestones, risks, and learning outcomes.",
  roadmap:
    "Create a staged learning roadmap with milestones, resources, project checkpoints, and assessment criteria.",
  interview:
    "Prepare interview practice with targeted questions, model answers, debugging prompts, and follow-up drills.",
  "code-review":
    "Review code for correctness, security, maintainability, performance, testing gaps, and concrete fixes.",
  documentation:
    "Generate clear technical documentation with overview, setup, architecture, API usage, operations, and troubleshooting.",
} as const;

export type AiTool = keyof typeof toolInstructions;

export interface AiRequest {
  prompt: string;
  context?: string;
}

export class AiService {
  async run(tool: AiTool, userId: string, input: AiRequest) {
    const env = getEnv();
    const openai = getOpenAIClient();
    const safetyIdentifier = crypto.createHash("sha256").update(userId).digest("hex").slice(0, 64);

    const response = await openai.responses.create({
      model: env.OPENAI_MODEL,
      instructions: [
        "You are part of DevUnity Tech Club Platform.",
        "Never invent private club data. Ask for missing facts when needed.",
        "Prefer actionable, structured output that a student builder can execute.",
        toolInstructions[tool],
      ].join(" "),
      input: [
        input.context ? `Context:\n${input.context}` : "",
        `Request:\n${input.prompt}`,
      ]
        .filter(Boolean)
        .join("\n\n"),
      max_output_tokens: 1400,
      store: false,
      safety_identifier: safetyIdentifier,
    });

    return {
      id: response.id,
      model: response.model,
      outputText: response.output_text,
      tool,
    };
  }
}
