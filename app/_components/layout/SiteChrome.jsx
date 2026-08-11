import Cursor from "@/app/_components/motion/Cursor";
import ScrollProgress from "@/app/_components/motion/ScrollProgress";

/**
 * Wraps every page with the fixed furniture: scroll indicator, custom cursor,
 * navbar, footer, and the grain overlay. Kept as a Server Component so the
 * navbar and footer it composes stay independently client/server.
 */
export default function SiteChrome({ navbar, footer, children }) {
  return (
    <div className="grain relative flex min-h-screen flex-col">
      <ScrollProgress />
      <Cursor />
      {navbar}
      <main className="flex-1">{children}</main>
      {footer}
    </div>
  );
}
