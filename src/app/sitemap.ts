import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { SOLUTIONS } from "@/data/solutions";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE_CONFIG.dateModified);

  const staticRoutes = [
    "",
    "/services",
    "/solutions",
    "/work",
    "/about",
    "/partnerships",
    "/contact",
    "/privacy",
    "/terms",
    "/refund-policy",
  ].map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : route === "/services" || route === "/solutions" ? 0.9 : 0.7,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const solutionRoutes = SOLUTIONS.map((solution) => ({
    url: `${SITE_CONFIG.siteUrl}/solutions/${solution.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes, ...solutionRoutes];
}
