import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@300;400;500;600;700&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="min-h-screen bg-[var(--color-ivory)] px-6 py-16 text-[var(--color-navy)]">
      <div className="mx-auto max-w-3xl rounded-[28px] border border-[var(--color-line)] bg-white p-8 shadow-[var(--shadow-soft)]">
        <p className="font-sans text-xs uppercase tracking-[0.32em] text-[var(--color-gold)]">
          Ryan J. Schwartz Law
        </p>
        <h1 className="mt-4 font-serif text-4xl">{message}</h1>
        <p className="mt-4 text-lg text-[var(--color-slate)]">{details}</p>
      </div>
      {stack && (
        <pre className="mx-auto mt-6 w-full max-w-3xl overflow-x-auto rounded-[28px] bg-[var(--color-navy)] p-6 text-sm text-white">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
