// functions/_middleware.js
export async function onRequest(context) {
  const { request } = context;

  // 优先用 request.cf.country（Workers/Pages 运行时提供）
  // 兼容：有时也可从 CF-IPCountry 头取（由 Cloudflare 注入）
  const country =
    request.cf?.country ||
    request.headers.get("CF-IPCountry") ||
    "XX";

  // ISO 3166-1 alpha-2 国家码白名单
  const allow = new Set([
    "BR", "BRA", 
    "PH", "PHL",
    "KW", "KWT",
    "SA", "SAU",
    "AE", "ARE",
    "OM", "OMN",
    "QA", "QAT",
    "BH", "BHR",
    "MY", "MYS",
    "JO", "JOR",
    "LB", "LBN",
  ]);

  if (!allow.has(country)) {
    return new Response("Access denied.", {
      status: 403,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  }

  // 放行：继续到静态资源/后续 Functions
  return context.next();
}
