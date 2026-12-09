import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/landing-page";

export const Route = createFileRoute("/my-ads-system")({
  head: () => ({ meta: [
    { title: "My Ads System | D2C Performance Marketing by Gaurav Sharma" },
    { name: "description", content: "Explore My Ads System, a done-for-you performance marketing funnel for D2C brands, with a clear offer and conditional money-back guarantee." },
    { property: "og:title", content: "My Ads System | Gaurav Sharma" },
    { property: "og:description", content: "A done-for-you D2C performance marketing system built around paid media, conversion and clear reporting." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: MyAdsSystem,
});

function MyAdsSystem() {
  return <LandingPage />;
}