import type { APIRoute } from "astro";
import { siteUrl } from "../data/search";
import { serviceGroups, serviceHref } from "../data/services";

export const GET: APIRoute = () => {
  const routes = [
    "/",
    "/om-oss/",
    "/kontakt/",
    "/produkter/",
    ...serviceGroups.flatMap(({ services }) => [...services].map(({ slug }) => serviceHref(slug))),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
