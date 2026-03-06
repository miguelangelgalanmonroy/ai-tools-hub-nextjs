"use client";

import { useState } from "react";

export default function ToolForm({ tool }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("demo");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setOutput("");
    setReason("");

    if (!input.trim()) {
      setError("Please enter some details first.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          toolSlug: tool.slug,
          input
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate content.");
      }

      setOutput(data.output || "No output generated.");
      setMode(data.mode || "demo");
      setReason(data.reason || "");
    } catch (submitError) {
      setError(submitError.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function copyOutput() {
    if (!output) {
      return;
    }

    try {
      await navigator.clipboard.writeText(output);
      setReason((prev) => (prev ? `${prev} Copied to clipboard.` : "Copied to clipboard."));
    } catch {
      setReason((prev) => (prev ? `${prev} Could not copy automatically.` : "Could not copy automatically."));
    }
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <label htmlFor="tool-input" className="block text-sm font-medium text-slate-700">
          Input
        </label>
        <textarea
          id="tool-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={tool.placeholder}
          className="min-h-40 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none ring-brand-500 transition focus:ring-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>

      {error ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {output ? (
        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-800">Generated Output</h3>
            <button
              type="button"
              onClick={copyOutput}
              className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Copy
            </button>
          </div>

          <pre className="whitespace-pre-wrap text-sm leading-6 text-slate-700">{output}</pre>

          <p className="mt-3 text-xs text-slate-500">
            Mode: <strong>{mode}</strong>
            {reason ? ` - ${reason}` : ""}
          </p>
        </div>
      ) : null}
    </section>
  );
}