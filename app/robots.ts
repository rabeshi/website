import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://gobaido.com/sitemap.xml",
    host: "https://gobaido.com",
  };
}
