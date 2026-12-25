const RENDER_ORIGIN = "https://habit-00to.onrender.com";

function apiPath(req) {
  const url = new URL(req.url, "https://dwdavis187.dev");
  const fromQuery = url.searchParams.get("path");
  if (fromQuery) return fromQuery.replace(/^\/+/, "");
  return url.pathname.replace(/^\/api\/?/, "").replace(/^habit\/?/, "");
}

export default async function handler(req, res) {
  const incoming = new URL(req.url, "https://dwdavis187.dev");
  const suffix = apiPath(req);
  const target = new URL(`${RENDER_ORIGIN}/api/${suffix}`);
  incoming.searchParams.forEach((value, key) => {
    if (key !== "path") target.searchParams.append(key, value);
  });

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value == null) continue;
    const lower = key.toLowerCase();
    if (["host", "connection", "content-length", "origin", "referer"].includes(lower)) continue;
    headers.set(key, Array.isArray(value) ? value.join(",") : value);
  }
  headers.set("accept-encoding", "identity");

  const init = { method: req.method, headers, redirect: "manual" };
  if (req.method !== "GET" && req.method !== "HEAD") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    if (chunks.length) init.body = Buffer.concat(chunks);
  }

  const upstream = await fetch(target, init);
  res.statusCode = upstream.status;
  upstream.headers.forEach((value, key) => {
    const lower = key.toLowerCase();
    if (["content-encoding", "transfer-encoding", "content-length"].includes(lower)) return;
    res.setHeader(key, value);
  });
  const body = Buffer.from(await upstream.arrayBuffer());
  res.end(body);
}
