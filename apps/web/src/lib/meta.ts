import { useEffect } from "react";

const HOME_TITLE =
  "Manhunt Game – Play Real-Life Hunters vs Runners | themanhunt.in";
const HOME_DESCRIPTION =
  "Play the outdoor manhunt game with friends. Create a lobby, track hunters and runners with live location pings, and play real-life manhunt anywhere.";
const HOME_CANONICAL = "https://themanhunt.in/";

/**
 * Sets the title, meta description, and canonical URL for a route, then
 * restores the home values on unmount. The app is a single-page bundle, so
 * without this every route would keep the home metadata.
 */
export function usePageMeta(
  title: string,
  description: string,
  path: string,
): void {
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousDescription = meta?.getAttribute("content") ?? HOME_DESCRIPTION;
    const previousCanonical = canonical?.getAttribute("href") ?? HOME_CANONICAL;

    document.title = title;
    meta?.setAttribute("content", description);
    canonical?.setAttribute(
      "href",
      path === "/" ? HOME_CANONICAL : `https://themanhunt.in${path}`,
    );

    return () => {
      document.title = HOME_TITLE;
      meta?.setAttribute("content", previousDescription);
      canonical?.setAttribute("href", previousCanonical);
    };
  }, [title, description, path]);
}
