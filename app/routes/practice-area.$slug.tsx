import { isRouteErrorResponse } from "react-router";

import type { Route } from "./+types/practice-area.$slug";

import { PracticeAreaDetailPage } from "~/pages/PracticeAreaDetailPage";
import { practiceAreas } from "~/data/site";

export function meta({ params }: Route.MetaArgs) {
  const area = practiceAreas.find((item) => item.slug === params.slug);

  return [{ title: `${area?.name ?? "Practice Area"} | Ryan J. Schwartz Law` }];
}

export function loader({ params }: Route.LoaderArgs) {
  const area = practiceAreas.find((item) => item.slug === params.slug);

  if (!area) {
    throw new Response("Not Found", { status: 404 });
  }

  return { area };
}

export default function PracticeAreaSlugRoute({ loaderData }: Route.ComponentProps) {
  return <PracticeAreaDetailPage area={loaderData.area} />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <main className="container-shell section-space">
        <div className="rounded-[32px] border border-[var(--color-line)] bg-white p-10 shadow-[var(--shadow-card)]">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--color-gold)]">
            Practice Area Not Found
          </p>
          <h1 className="mt-5 font-serif text-4xl text-[var(--color-navy)]">
            The requested practice area could not be found.
          </h1>
        </div>
      </main>
    );
  }

  throw error;
}
