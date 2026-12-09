# New branded homepage

## Scope
- Move the existing funnel page to `/my-ads-system`, preserve its sections, offers, and webinar link, and label it “My Ads System.”
- Build a new homepage at `/` for scalewithgaurav.com in the established black, white, and gold brand.
- Include a clear founder-led introduction, trust cues, case studies, meeting and testimonial imagery, services/process, FAQs, and calls to action that lead into the existing funnel without inventing checkout links or unsupported claims.
- Use temporary images until the user supplies personal and proof assets.

## Implementation notes
- Use separate TanStack route files with unique metadata and keep the existing webinar route intact.
- Reuse the current landing page for the renamed funnel page; create a dedicated component for the new homepage.
- Use existing semantic design tokens and restrained motion, including scroll-triggered testimonial reveals that respect reduced-motion preferences.
- Verify both routes at desktop and mobile sizes, confirm navigation and page metadata, run relevant tests, inspect build logs, and commit the finished changes.
