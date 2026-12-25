const HABIT_ORIGIN = "https://habit-three-delta.vercel.app";
const PUBLIC_ORIGIN = "https://dwdavis187.dev";

function clerkPath(req) {
  const url = new URL(req.url, PUBLIC_ORIGIN);
  const fromQuery = url.searchParams.get("path");
  if (fromQuery) return fromQuery.replace(/^\/+/, "");
  return url.pathname.replace(/^\/__clerk\/?/, "").replace(/^\/api\/clerk\/?/, "");
}

function rewriteLocation(value) {
  if (!value) return value;
  return value
    .replaceAll(`${HABIT_ORIGIN}/__clerk`, `${PUBLIC_ORIGIN}/__clerk`)
    .replaceAll("https://habit-three-delta.vercel.app/__clerk", `${PUBLIC_ORIGIN}/__clerk`);
}

function rewriteCookie(value) {
  return value
    .replace(/;\s*Domain=\.?habit-three-delta\.vercel\.app/gi, "")
    .replace(/;\s*Domain=\.?dwdavis187\.dev/gi, "");
}

export default async function handler(req, res) {
  const incoming = new URL(req.url, PUBLIC_ORIGIN);
  const suffix = clerkPath(req);
  const target = new URL(`${HABIT_ORIGIN}/__clerk/${suffix}`);
  incoming.searchParams.forEach((value, key) => {
    if (key !== "path") target.searchParams.append(key, value);
  });

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value == null) continue;
    const lower = key.toLowerCase();
    if (
      [
        "host",
        "connection",
        "content-length",
        "origin",
        "referer",
        "x-forwarded-host",
        "x-forwarded-proto",
        "x-forwarded-for",
        "forwarded",
        "x-vercel-deployment-url",
        "x-vercel-forwarded-for",
        "x-real-ip",
      ].includes(lower)
    ) {
      continue;
    }
    headers.set(key, Array.isArray(value) ? value.join(",") : value);
  }
  headers.set("origin", HABIT_ORIGIN);
  headers.set("referer", `${HABIT_ORIGIN}/`);
  headers.set("x-forwarded-host", "habit-three-delta.vercel.app");
  headers.set("x-forwarded-proto", "https");

  const init = { method: req.method, headers, redirect: "manual" };
  if (req.method !== "GET" && req.method !== "HEAD") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    if (chunks.length) init.body = Buffer.concat(chunks);
  }

  const upstream = await fetch(target, init);
  res.statusCode = upstream.status;

  const cookies =
    typeof upstream.headers.getSetCookie === "function" ? upstream.headers.getSetCookie() : [];
  upstream.headers.forEach((value, key) => {
    const lower = key.toLowerCase();
    if (["content-encoding", "transfer-encoding", "content-length", "set-cookie"].includes(lower)) {
      return;
    }
    if (lower === "location") {
      res.setHeader("location", rewriteLocation(value));
      return;
    }
    if (lower === "access-control-allow-origin") {
      res.setHeader(key, value === HABIT_ORIGIN ? PUBLIC_ORIGIN : value);
      return;
    }
    res.setHeader(key, value);
  });
  if (cookies.length) {
    res.setHeader(
      "set-cookie",
      cookies.map(rewriteCookie)
    );
  }

  const body = Buffer.from(await upstream.arrayBuffer());
  res.end(body);
}
