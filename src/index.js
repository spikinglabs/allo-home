// 小鹿安家 Allo Home Worker: static pages from ./public, plus small APIs.
// Phase 1 adds /api/rent-check, /api/report and /mcp (home_rent_check, home_find_flat),
// which the gateway at mcp.allo.land fronts with the prefix "home".
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, service: "allo-home" });
    }
    return env.ASSETS.fetch(request);
  },
};
