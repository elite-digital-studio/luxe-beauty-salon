import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("portfolio sitemap", () => {
  it("includes all ten public content pages and excludes the sitemap endpoint", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual([
      "/",
      "/about",
      "/book",
      "/contact",
      "/faq",
      "/gallery",
      "/gift-cards",
      "/receptionist",
      "/services",
      "/stylists",
    ]);
  });
  it("uses the exact public origin without made-up modification dates", () => {
    const xml = sitemapXML("https://velvet-glow-salon-demo.lovable.app", [{ path: "/services" }]);
    expect(xml).toContain("<loc>https://velvet-glow-salon-demo.lovable.app/services</loc>");
    expect(xml).not.toContain("<lastmod>");
  });
  it("rejects external and query-bearing sitemap paths", () => {
    for (const path of ["//example.invalid", "/book?service=blowout", "/#main"]) {
      expect(() => sitemapXML("https://velvet-glow-salon-demo.lovable.app", [{ path }])).toThrow(
        "Invalid sitemap path",
      );
    }
  });
});
