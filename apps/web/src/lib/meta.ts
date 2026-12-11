import { useEffect } from "react";

const HOME_TITLE =
  "Manhunt Game – Play Real-Life Hunters vs Runners | themanhunt.in";
const HOME_DESCRIPTION =
  "Play the outdoor manhunt game with friends. Create a lobby, track hunters and runners with live location pings, and play real-life manhunt anywhere.";
const HOME_CANONICAL = "https://themanhunt.in/";

/**
 * Sets the title, meta description, and canonical URL for a route. The app is a
 * single-page bundle, so without this every route would keep the home metadata.
 * On unmount the home values come back, but only if this page still owns the
 * tags, so a transition into another metadata page is not overwritten.
 */
export function usePageMeta(
  title: string,
  description: string,
  path: string,
): void {
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const url = path === "/" ? HOME_CANONICAL : `https://themanhunt.in${path}`;

    document.title = title;
    meta?.setAttribute("content", description);
    canonical?.setAttribute("href", url);

    return () => {
      if (document.title !== title) return;
      document.title = HOME_TITLE;
      meta?.setAttribute("content", HOME_DESCRIPTION);
      canonical?.setAttribute("href", HOME_CANONICAL);
    };
  }, [title, description, path]);
}
