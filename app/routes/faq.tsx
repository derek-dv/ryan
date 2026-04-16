import type { Route } from "./+types/faq";

import { FAQPage } from "~/pages/FAQPage";

export function meta({}: Route.MetaArgs) {
  return [{ title: "FAQ | Ryan J. Schwartz Law" }];
}

export default function FAQRoute() {
  return <FAQPage />;
}
