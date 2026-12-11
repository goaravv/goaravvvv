import { createFileRoute } from "@tanstack/react-router";
import { BrandHomepage } from "@/components/homepage/brand-homepage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gaurav Sharma | D2C Growth & Performance Marketing" },
      { name: "description", content: "Explore a deliberate growth approach for D2C brands, from paid media and conversion journeys to practical measurement." },
      { property: "og:title", content: "Gaurav Sharma | D2C Growth & Performance Marketing" },
      { property: "og:description", content: "A connected performance marketing approach for D2C brands—built around paid media, conversion and clearer decisions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() { return <BrandHomepage />; }
