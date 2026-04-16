import type { Route } from "./+types/practice-areas";

import { PracticeAreasPage } from "~/pages/PracticeAreasPage";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Practice Areas | Ryan J. Schwartz Law" }];
}

export default function PracticeAreasRoute() {
  return <PracticeAreasPage />;
}
