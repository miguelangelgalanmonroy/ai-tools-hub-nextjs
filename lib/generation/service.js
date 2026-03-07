import { callOpenAI } from "@/lib/ai/openaiClient";
import { generateDemoOutput } from "@/lib/demoOutput";
import { getToolBySlug } from "@/lib/tools";

const VARIANT_INSTRUCTIONS = {
  balanced: "Use a balanced style: practical, clear, and concise.",
  creative: "Use a creative style with originality and vivid wording.",
  professional: "Use a professional style suitable for business audiences.",
  direct: "Use a direct style with short, actionable options and no fluff."
};

function buildPrompt(tool, input, variant) {
  const variantInstruction = VARIANT_INSTRUCTIONS[variant] || VARIANT_INSTRUCTIONS.balanced;

  return [
    tool.prompt,
    variantInstruction,
    "Return clean plain text. Use numbered lists when multiple options are provided.",
    `User input: ${input}`
  ].join("\n\n");
}

export async function generateToolOutput({ toolSlug, input, variant }) {
  const tool = getToolBySlug(toolSlug);

  if (!tool) {
    return {
      ok: false,
      status: 400,
      error: "Invalid tool"
    };
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

  if (!apiKey) {
    return {
      ok: true,
      status: 200,
      output: generateDemoOutput(tool, input, variant),
      mode: "demo",
      degraded: true,
      reason: "No OPENAI_API_KEY configured.",
      model
    };
  }

  const prompt = buildPrompt(tool, input, variant);

  const liveResult = await callOpenAI({
    apiKey,
    model,
    input: prompt,
    temperature: variant === "professional" ? 0.5 : 0.8,
    timeoutMs: 16_000,
    maxRetries: 2
  });

  if (!liveResult.ok) {
    return {
      ok: true,
      status: 200,
      output: generateDemoOutput(tool, input, variant),
      mode: "demo",
      degraded: true,
      reason: liveResult.error,
      providerStatus: liveResult.status,
      model
    };
  }

  return {
    ok: true,
    status: 200,
    output: liveResult.output,
    mode: "live",
    degraded: false,
    reason: "",
    model
  };
}