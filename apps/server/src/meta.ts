/**
 * Routes that get their own head tags in the HTML the server sends. The app is
 * a single-page bundle, so without this the raw response for every route would
 * carry the home title and description, which is all a crawler sees before it
 * runs JS.
 */
const ROUTE_META: Record<string, { title: string; description: string }> = {
  "/how-to-play": {
    title: "How to Play Real Life Manhunt: Rules & GPS Pings | themanhunt.in",
    description:
      "Learn the manhunt rules and how to play real life manhunt with friends. Hunters vs runners, 60-minute rounds, and live location pings explained.",
  },
};

/** Swap the head tags in the built index.html for a route's own metadata. */
export function renderShell(html: string, pathname: string): string {
  const route = pathname.replace(/\/+$/, "") || "/";
  const meta = ROUTE_META[route];
  if (!meta) return html;
  const url = `https://themanhunt.in${route}`;
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
    .replace(
      /(<meta name="description" content=")[^"]*(")/,
      `$1${meta.description}$2`,
    )
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${meta.title}$2`)
    .replace(
      /(<meta property="og:description" content=")[^"]*(")/,
      `$1${meta.description}$2`,
    )
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(
      /(<meta name="twitter:title" content=")[^"]*(")/,
      `$1${meta.title}$2`,
    )
    .replace(
      /(<meta name="twitter:description" content=")[^"]*(")/,
      `$1${meta.description}$2`,
    );
}
