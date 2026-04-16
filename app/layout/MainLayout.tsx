import { Outlet } from "react-router";

import { Footer } from "~/components/Footer";
import { Navbar } from "~/components/Navbar";
import { PageTransition } from "~/components/PageTransition";

export default function MainLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <PageTransition>
        <Outlet />
      </PageTransition>
      <Footer />
    </div>
  );
}
