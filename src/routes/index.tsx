import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/landing-page";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Funnel Based Performance Marketing System" },
    { name: "description", content: "Scale your D2C brand with proven results & systems. 100% proven results | Money back guarantee." },
    { property: "og:title", content: "Funnel Based Performance Marketing System" },
    { property: "og:description", content: "Scale your D2C brand with proven performance marketing funnels and a money back guarantee." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});
function Index() { return <LandingPage />; }
