import type { Route } from "./+types/about";

import { AboutPage } from "~/pages/AboutPage";

export function meta({}: Route.MetaArgs) {
  return [{ title: "About | Ryan J. Schwartz Law" }];
}

export default function AboutRoute() {
  return <AboutPage />;
}
