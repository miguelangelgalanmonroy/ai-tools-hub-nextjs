import { getSiteUrl } from "@/lib/siteConfig";
import { tools } from "@/lib/tools";

export default function sitemap() {
  const siteUrl = getSiteUrl();

  const toolPages = tools.map((tool) => ({
    url: `${siteUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1
    },
    ...toolPages
  ];
}