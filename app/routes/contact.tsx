import type { Route } from "./+types/contact";

import { ContactPage } from "~/pages/ContactPage";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Contact | Ryan J. Schwartz Law" }];
}

export default function ContactRoute() {
  return <ContactPage />;
}
