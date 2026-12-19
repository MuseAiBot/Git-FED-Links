// Git-FED Links permanent Worker.
// Serves the whole links page at / so it can be embedded whole-page
// (Google Sites embed pattern: no CSP, no X-Frame-Options on HTML).
import { SITE_HTML } from "./site.js";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json(
        { ok: true, worker: "git-fed-links", page: "Git-FED — Links" },
        { headers: { "x-content-type-options": "nosniff" } }
      );
    }
    if (url.pathname === "/" || url.pathname === "/index.html" || url.pathname === "/links") {
      return new Response(SITE_HTML, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=300",
          "x-content-type-options": "nosniff",
          "referrer-policy": "no-referrer-when-downgrade",
        },
      });
    }
    return new Response("Not found", { status: 404 });
  },
};
