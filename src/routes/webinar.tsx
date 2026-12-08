import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/landing-page";

export const Route = createFileRoute("/webinar")({
  head: () => ({ meta: [
    { title: "D2C Funnel Performance Marketing Webinar | Live on Zoom" },
    { name: "description", content: "Learn a performance marketing system to grow your D2C brand profitably. Join the 90-minute live Zoom webinar on 3 January 2027 at 8 PM IST for ₹99." },
    { property: "og:title", content: "D2C Funnel Performance Marketing Webinar" },
    { property: "og:description", content: "Funnel strategy, campaign planning and live Q&A for D2C founders. 3 January 2027, 8 PM IST. Enroll for ₹99." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: WebinarPage,
});
function WebinarPage() { return <LandingPage isWebinar />; }
