"use client";

import { useEffect, useState } from "react";

const VARIANTS = [
  { value: "balanced", label: "Balanced" },
  { value: "creative", label: "Creative" },
  { value: "professional", label: "Professional" },
  { value: "direct", label: "Direct" }
];

function historyKey(slug) {
  return `ai-tools-history:${slug}`;
}

async function sendTelemetry(payload) {
  try {
    await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true
    });
  } catch {
    // Telemetry should never block UX.
  }
}

function LoadingOutput() {
  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="shimmer mb-2 h-4 w-40 rounded" />
      <div className="shimmer mb-2 h-3 w-full rounded" />
      <div className="shimmer mb-2 h-3 w-[92%] rounded" />
      <div className="shimmer h-3 w-[74%] rounded" />
    </div>
  );
}

export default function ToolForm({ tool }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("demo");
  const [variant, setVariant] = useState("balanced");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(historyKey(tool.slug));
      const parsed = raw ? JSON.parse(raw) : [];
      setHistory(Array.isArray(parsed) ? parsed : []);
    } catch {
      setHistory([]);
    }
  }, [tool.slug]);

  function persistHistory(nextHistory) {
    setHistory(nextHistory);

    try {
      localStorage.setItem(historyKey(tool.slug), JSON.stringify(nextHistory));
    } catch {
      // Ignore storage errors to keep UX responsive.
    }
  }

  async function runGeneration(event) {
    if (event) {
      event.preventDefault();
    }

    setError("");
    setOutput("");
    setReason("");

    if (!input.trim()) {
      setError("Please enter some details first.");
      await sendTelemetry({ eventName: "generate_error", toolSlug: tool.slug, detail: "empty_input" });
      return;
    }

    setLoading(true);
    await sendTelemetry({ eventName: "generate_clicked", toolSlug: tool.slug });

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          toolSlug: tool.slug,
          input,
          variant,
          honeypot: ""
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate content.");
      }

      const resolvedOutput = data.output || "No output generated.";
      const resolvedMode = data.mode || "demo";

      setOutput(resolvedOutput);
      setMode(resolvedMode);
      setReason(data.reason || "");

      const nextHistory = [
        {
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          input,
          output: resolvedOutput,
          mode: resolvedMode,
          variant
        },
        ...history
      ].slice(0, 8);

      persistHistory(nextHistory);

      await sendTelemetry({
        eventName: "generate_success",
        toolSlug: tool.slug,
        mode: resolvedMode
      });
    } catch (submitError) {
      setError(submitError.message || "Something went wrong.");

      await sendTelemetry({
        eventName: "generate_error",
        toolSlug: tool.slug,
        detail: submitError.message || "request_failed"
      });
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
      await sendTelemetry({ eventName: "copy_output", toolSlug: tool.slug, mode });
    } catch {
      setReason((prev) => (prev ? `${prev} Could not copy automatically.` : "Could not copy automatically."));
    }
  }

  function handleHistoryItem(item) {
    setInput(item.input);
    setOutput(item.output);
    setMode(item.mode);
    setVariant(item.variant || "balanced");
    setReason(`Loaded from history (${new Date(item.createdAt).toLocaleString()}).`);
    sendTelemetry({ eventName: "history_used", toolSlug: tool.slug, mode: item.mode });
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur-sm sm:p-6">
      <form className="space-y-5" onSubmit={runGeneration}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="tool-variant" className="block text-sm font-medium text-slate-700">
              Output style
            </label>
            <select
              id="tool-variant"
              value={variant}
              onChange={(event) => {
                setVariant(event.target.value);
                sendTelemetry({ eventName: "variant_changed", toolSlug: tool.slug, detail: event.target.value });
              }}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-slate-300 transition focus:ring-2"
            >
              {VARIANTS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <div className="hidden rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 sm:block">
            <p className="font-medium text-slate-700">Tip</p>
            <p className="mt-1">Include audience + tone + context to get stronger outputs.</p>
          </div>
        </div>

        <div>
          <label htmlFor="tool-input" className="block text-sm font-medium text-slate-700">
            Input
          </label>
          <textarea
            id="tool-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={tool.placeholder}
            className="mt-2 min-h-40 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none ring-slate-300 transition focus:ring-2"
          />
          <input
            tabIndex={-1}
            autoComplete="off"
            type="text"
            name="company"
            className="hidden"
            value=""
            readOnly
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tool.examples?.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => setInput(example)}
              className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-700 transition hover:bg-slate-200"
            >
              {example}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Generating..." : "Generate"}
          </button>

          <button
            type="button"
            disabled={loading || !input.trim()}
            onClick={runGeneration}
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-70"
          >
            Regenerate
          </button>
        </div>
      </form>

      {error ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      ) : null}

      {loading ? <LoadingOutput /> : null}

      {output && !loading ? (
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="font-[var(--font-heading)] text-sm font-semibold text-slate-800">Generated Output</h3>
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

      {history.length ? (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
          <h4 className="font-[var(--font-heading)] text-sm font-semibold text-slate-800">Recent generations</h4>
          <div className="mt-3 grid gap-2">
            {history.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleHistoryItem(item)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs text-slate-700 transition hover:bg-slate-100"
              >
                <span className="block truncate font-medium text-slate-800">{item.input}</span>
                <span className="block truncate text-slate-500">
                  {item.variant} | {item.mode}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}