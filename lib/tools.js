export const tools = [
  {
    slug: "business-name-generator",
    name: "Business Name Generator",
    description: "Get memorable, brandable business name ideas in seconds.",
    placeholder: "Describe your business, niche, and tone...",
    prompt:
      "You are a naming expert. Generate 10 business name ideas from the user input. Include a short reason for each name.",
    examples: [
      "Online accounting platform for freelancers",
      "Eco-friendly cleaning brand for families",
      "Modern coffee shop focused on remote workers"
    ],
    outputHint: "You will get multiple name options with brief rationale."
  },
  {
    slug: "instagram-bio-generator",
    name: "Instagram Bio Generator",
    description: "Create punchy Instagram bios for personal or brand profiles.",
    placeholder: "Tell us about your profile, audience, and vibe...",
    prompt:
      "You are a social media strategist. Generate 8 Instagram bio options from the user input. Keep each bio under 150 characters.",
    examples: [
      "Fitness coach helping busy professionals",
      "Travel creator focused on budget adventures",
      "Jewelry brand with minimalist style"
    ],
    outputHint: "You will get short bio variants ready to paste."
  },
  {
    slug: "youtube-title-generator",
    name: "YouTube Title Generator",
    description: "Craft clickable YouTube titles based on your video idea.",
    placeholder: "What is your video about? Include keyword and target viewer...",
    prompt:
      "You are a YouTube growth specialist. Generate 12 title options based on the user input. Prioritize clarity and click-through potential.",
    examples: [
      "Beginner guide to Notion productivity systems",
      "How to edit short-form videos faster",
      "Personal finance tips for first job"
    ],
    outputHint: "You will get title ideas optimized for clicks and clarity."
  },
  {
    slug: "startup-name-generator",
    name: "Startup Name Generator",
    description: "Generate startup names for products, apps, and SaaS projects.",
    placeholder: "Describe your startup idea, industry, and positioning...",
    prompt:
      "You are a startup branding consultant. Generate 12 startup names from the user input. Group them into modern, playful, and premium styles.",
    examples: [
      "AI recruiting platform for SMBs",
      "B2B cybersecurity monitoring for e-commerce",
      "Meal planning app for athletes"
    ],
    outputHint: "You will get grouped naming concepts by brand style."
  },
  {
    slug: "slogan-generator",
    name: "Slogan Generator",
    description: "Produce short, impactful slogans for your brand or campaign.",
    placeholder: "Share your brand, audience, and key message...",
    prompt:
      "You are a creative copywriter. Generate 12 slogans based on the user input. Keep them concise and distinct.",
    examples: [
      "Sustainable fashion brand for urban millennials",
      "Productivity app for remote software teams",
      "Organic pet food for health-conscious owners"
    ],
    outputHint: "You will get compact, campaign-ready slogan options."
  }
];

export function getToolBySlug(slug) {
  return tools.find((tool) => tool.slug === slug);
}