import type { Route } from "./+types/index";

import { HomePage } from "~/pages/HomePage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Ryan J. Schwartz Law | Casper, Wyoming Attorney" },
    {
      name: "description",
      content:
        "Premium Wyoming law firm website demo for Ryan J. Schwartz Law, featuring practice areas, attorney profile, testimonials, and consultation-focused pages.",
    },
  ];
}

export default function IndexRoute() {
  return <HomePage />;
}
