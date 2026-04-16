import type { Route } from "./+types/testimonials";

import { TestimonialsPage } from "~/pages/TestimonialsPage";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Testimonials | Ryan J. Schwartz Law" }];
}

export default function TestimonialsRoute() {
  return <TestimonialsPage />;
}
