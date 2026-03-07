function sanitizeWords(text) {
  return text
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 8);
}

function titleCase(value) {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function buildNameIdeas(baseWords) {
  const first = baseWords[0] || "Nova";
  const second = baseWords[1] || "Labs";
  const third = baseWords[2] || "Core";

  return [
    `${titleCase(first)}${titleCase(second)}`,
    `${titleCase(first)}ly`,
    `${titleCase(second)}Forge`,
    `${titleCase(first)}Nest`,
    `${titleCase(first)}Bridge`,
    `${titleCase(second)}Works`,
    `${titleCase(first)}Flow`,
    `${titleCase(second)}Studio`,
    `${titleCase(third)}Pulse`,
    `${titleCase(first)}${titleCase(third)}`
  ];
}

function listToText(title, items) {
  return `${title}\n\n${items.map((item, index) => `${index + 1}. ${item}`).join("\n")}`;
}

function applyVariant(items, variant) {
  if (variant === "direct") {
    return items.map((item) => item.replace(/\.$/, ""));
  }

  if (variant === "professional") {
    return items.map((item) => `${item} (professional tone)`);
  }

  if (variant === "creative") {
    return items.map((item) => `? ${item}`);
  }

  return items;
}

export function generateDemoOutput(tool, input, variant = "balanced") {
  const words = sanitizeWords(input);
  const names = applyVariant(buildNameIdeas(words), variant);
  const topic = titleCase(words.join(" ")) || "Your Idea";

  if (tool.slug === "business-name-generator" || tool.slug === "startup-name-generator") {
    return listToText(`${tool.name} (Demo Mode)`, names);
  }

  if (tool.slug === "instagram-bio-generator") {
    return listToText(
      `${tool.name} (Demo Mode)`,
      applyVariant(
        [
          `Building ${topic} one post at a time.`,
          `${topic} tips, stories, and behind-the-scenes.`,
          `Helping people grow with ${topic}.`,
          `${topic} creator | Daily practical ideas.`,
          `Turning ${topic} into simple wins.`,
          `${topic} insights for ambitious builders.`
        ],
        variant
      )
    );
  }

  if (tool.slug === "youtube-title-generator") {
    return listToText(
      `${tool.name} (Demo Mode)`,
      applyVariant(
        [
          `How to Master ${topic} in 10 Minutes`,
          `${topic}: 7 Mistakes to Avoid`,
          `I Tried ${topic} for 30 Days (Results)`,
          `The Beginner's Guide to ${topic}`,
          `${topic} Strategies That Actually Work`,
          `Do This Before You Start ${topic}`
        ],
        variant
      )
    );
  }

  if (tool.slug === "slogan-generator") {
    return listToText(
      `${tool.name} (Demo Mode)`,
      applyVariant(
        [
          `${topic}, made simple.`,
          `Build better with ${topic}.`,
          `${topic} that moves you forward.`,
          `Small steps, big ${topic}.`,
          `${topic} for real results.`,
          `Start strong with ${topic}.`
        ],
        variant
      )
    );
  }

  return listToText(`Generated Output (Demo Mode)`, names);
}