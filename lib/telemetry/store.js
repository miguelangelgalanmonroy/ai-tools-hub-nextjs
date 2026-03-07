const TELEMETRY_STATE =
  globalThis.__aiToolsTelemetry ||
  {
    generation: {
      total: 0,
      live: 0,
      demo: 0,
      errors: 0,
      byTool: {}
    },
    events: {
      total: 0,
      byName: {}
    },
    updatedAt: null
  };

globalThis.__aiToolsTelemetry = TELEMETRY_STATE;

function ensureToolBucket(toolSlug) {
  if (!TELEMETRY_STATE.generation.byTool[toolSlug]) {
    TELEMETRY_STATE.generation.byTool[toolSlug] = {
      total: 0,
      live: 0,
      demo: 0,
      errors: 0
    };
  }

  return TELEMETRY_STATE.generation.byTool[toolSlug];
}

export function recordGenerationMetric({ toolSlug, mode, hasError }) {
  TELEMETRY_STATE.generation.total += 1;

  if (mode === "live") {
    TELEMETRY_STATE.generation.live += 1;
  }

  if (mode === "demo") {
    TELEMETRY_STATE.generation.demo += 1;
  }

  if (hasError) {
    TELEMETRY_STATE.generation.errors += 1;
  }

  const toolBucket = ensureToolBucket(toolSlug);
  toolBucket.total += 1;
  toolBucket[mode] += 1;

  if (hasError) {
    toolBucket.errors += 1;
  }

  TELEMETRY_STATE.updatedAt = new Date().toISOString();
}

export function recordClientEvent(eventName, { toolSlug = "unknown" } = {}) {
  TELEMETRY_STATE.events.total += 1;
  TELEMETRY_STATE.events.byName[eventName] =
    (TELEMETRY_STATE.events.byName[eventName] || 0) + 1;

  if (toolSlug && toolSlug !== "unknown") {
    ensureToolBucket(toolSlug);
  }

  TELEMETRY_STATE.updatedAt = new Date().toISOString();
}

export function getTelemetrySummary() {
  const { total, live, demo, errors } = TELEMETRY_STATE.generation;
  const liveRatio = total ? Number((live / total).toFixed(3)) : 0;
  const demoRatio = total ? Number((demo / total).toFixed(3)) : 0;

  return {
    generatedAt: new Date().toISOString(),
    updatedAt: TELEMETRY_STATE.updatedAt,
    generation: {
      total,
      live,
      demo,
      errors,
      liveRatio,
      demoRatio,
      byTool: TELEMETRY_STATE.generation.byTool
    },
    events: TELEMETRY_STATE.events
  };
}