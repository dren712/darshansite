import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://darshangaikwad.online", changeFrequency: "monthly", priority: 1 }];
}
