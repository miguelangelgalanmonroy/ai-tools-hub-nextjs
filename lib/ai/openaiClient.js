function safeJsonParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function callOpenAI({
  apiKey,
  model,
  input,
  temperature = 0.8,
  timeoutMs = 15_000,
  maxRetries = 2
}) {
  const requestBody = {
    model,
    input,
    temperature
  };

  let lastError = "Unknown OpenAI error";

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify(requestBody),
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (response.ok) {
        const data = await response.json();
        const output = data.output_text || "";

        if (!output.trim()) {
          return {
            ok: false,
            status: response.status,
            error: "Empty output from model"
          };
        }

        return {
          ok: true,
          status: response.status,
          output
        };
      }

      const raw = await response.text();
      const parsed = safeJsonParse(raw);
      lastError =
        parsed?.error?.message ||
        raw ||
        `OpenAI request failed with status ${response.status}`;

      const retryable = response.status === 429 || response.status >= 500;

      if (!retryable || attempt === maxRetries) {
        return {
          ok: false,
          status: response.status,
          error: lastError
        };
      }

      await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
    } catch (error) {
      clearTimeout(timeout);

      lastError =
        error?.name === "AbortError"
          ? `OpenAI timeout after ${timeoutMs}ms`
          : error?.message || "Network error calling OpenAI";

      if (attempt === maxRetries) {
        return {
          ok: false,
          status: 0,
          error: lastError
        };
      }

      await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
    }
  }

  return {
    ok: false,
    status: 0,
    error: lastError
  };
}