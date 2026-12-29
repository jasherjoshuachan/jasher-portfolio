import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://jasherchan.truehubsolutions.com",
    },
    {
      url: "https://jasherchan.truehubsolutions.com/bulig",
    },
  ];
}
