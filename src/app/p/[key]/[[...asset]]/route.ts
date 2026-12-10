import { createHash } from "node:crypto";

type Packet = {
  key: string;
  origin: string;
  entry: string;
  indexPath?: string;
  files: Record<string, string>;
};

const headers = {
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "Cache-Control": "private, no-store",
};

const contentTypes: Record<string, string> = {
  html: "text/html; charset=utf-8", css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8", pdf: "application/pdf",
  png: "image/png", jpg: "image/jpeg", webp: "image/webp",
  svg: "image/svg+xml", ttf: "font/ttf",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string; asset?: string[] }> },
) {
  const { key, asset } = await context.params;
  const settings = process.env.UNLISTED_PROFILE_PACKET;
  const packet: Packet | undefined = settings ? JSON.parse(settings) : undefined;
  const missing = () => new Response("Not found", { status: 404, headers });
  if (!packet || key !== packet.key) return missing();
  const file = asset?.join("/") ?? packet.entry;
  if (!Object.hasOwn(packet.files, file)) return missing();

  // Only serve the bytes approved for this packet, even if its upstream changes.
  const sourcePath = file === "index.html" ? (packet.indexPath ?? "/") : file.replace(/\.html$/, "");
  const upstream = await fetch(new URL(sourcePath, packet.origin), {
    redirect: "error", next: { revalidate: 300 }, signal: AbortSignal.timeout(15000),
  });
  if (!upstream.ok) return new Response("Temporarily unavailable", { status: 502, headers });
  const extension = file.split(".").pop() ?? "";
  let data = Buffer.from(await upstream.arrayBuffer());
  if (extension === "html") {
    // The static host may add an inline browser script after the document footer.
    data = Buffer.from(data.toString("utf8").replace(/<script>[^]*?<\/script>/gi, ""));
  }
  if (createHash("sha256").update(data).digest("hex") !== packet.files[file]) {
    return new Response("Temporarily unavailable", { status: 502, headers });
  }

  let body: BodyInit = new Uint8Array(data);
  if (extension === "html") {
    const base = "/p/" + encodeURIComponent(key);
    body = data.toString("utf8").replace(/\b(href|src)="([^"]+)"/g, (whole, attr, link: string) => {
      if (link.startsWith("#") || /^[a-z]+:/i.test(link)) return whole;
      const local = link.startsWith("./") ? "index.html" + link.slice(2) : link;
      return attr + '="' + (local === packet.entry ? base : base + "/" + local) + '"';
    });
  }
  return new Response(body, {
    headers: {
      ...headers,
      "Content-Type": contentTypes[extension] || "application/octet-stream",
      "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'",
    },
  });
}
