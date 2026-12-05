import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = [
  "/",
  "/about",
  "/features",
  "/how-it-works",
  "/bands",
  "/method",
  "/phrases",
  "/pricing",
  "/stories",
  "/blog",
  "/blog/how-the-desk-sorts-a-note",
  "/blog/what-an-emergency-phrase-does",
  "/blog/the-triage-enabled-flag",
  "/contact",
  "/faq",
  "/privacy",
  "/terms",
  "/disclaimer",
  "/accessibility",
  "/changelog",
  "/login",
  "/register",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
