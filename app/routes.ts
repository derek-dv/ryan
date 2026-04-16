import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("layout/MainLayout.tsx", [
    index("routes/index.tsx"),
    route("about", "routes/about.tsx"),
    route("practice-areas", "routes/practice-areas.tsx"),
    route("practice-area/:slug", "routes/practice-area.$slug.tsx"),
    route("testimonials", "routes/testimonials.tsx"),
    route("faq", "routes/faq.tsx"),
    route("contact", "routes/contact.tsx"),
  ]),
] satisfies RouteConfig;
