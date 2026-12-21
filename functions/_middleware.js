/**
 * Cloudflare Pages middleware: send the duplicate www host to the canonical
 * apex domain with a permanent redirect, preserving path and query string.
 * All other requests pass through unchanged.
 */
export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (url.hostname === "www.campbellk9s.com") {
    url.hostname = "campbellk9s.com";
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
