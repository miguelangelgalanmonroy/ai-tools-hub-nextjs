import { NextResponse } from "next/server";
import { getToolBySlug } from "@/lib/tools";
import { generateDemoOutput } from "@/lib/demoOutput";

export async function POST(request) {
  let input = "";
  let tool = null;

  try {
    const body = await request.json();
    input = body?.input?.trim() || "";
    const toolSlug = body?.toolSlug;

    if (!input || !toolSlug) {
      return NextResponse.json({ error: "Missing tool or input." }, { status: 400 });
    }

    tool = getToolBySlug(toolSlug);

    if (!tool) {
      return NextResponse.json({ error: "Invalid tool." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        output: generateDemoOutput(tool, input),
        mode: "demo",
        reason: "No OPENAI_API_KEY configured."
      });
    }

    const prompt = `${tool.prompt}\n\nUser input: ${input}`;

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        input: prompt,
        temperature: 0.8
      })
    });

    if (!response.ok) {
      return NextResponse.json({
        output: generateDemoOutput(tool, input),
        mode: "demo",
        reason: "OpenAI request failed. Running with local demo generation."
      });
    }

    const data = await response.json();
    const output = data.output_text || "No output returned.";

    return NextResponse.json({ output, mode: "live" }, { status: 200 });
  } catch (error) {
    if (tool && input) {
      return NextResponse.json({
        output: generateDemoOutput(tool, input),
        mode: "demo",
        reason: error?.message || "Temporary server issue."
      });
    }

    return NextResponse.json(
      { error: error?.message || "Failed to generate content." },
      { status: 500 }
    );
  }
}