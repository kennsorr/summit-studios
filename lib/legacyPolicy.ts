import fs from "fs";
import path from "path";

/** Rewrites legacy *.html hrefs in a fragment to Next.js routes */
export function rewriteLegacyLinks(html: string): string {
  return html.replace(
    /href="([^"]+)"/g,
    (full, raw: string) => {
      if (
        raw.startsWith("http") ||
        raw.startsWith("mailto:") ||
        raw.startsWith("#") ||
        raw.startsWith("/")
      ) {
        return full;
      }
      const [file, hash] = raw.split("#");
      const name = file.replace(/^\.\//, "").replace(/\.html$/, "");
      const routes: Record<string, string> = {
        index: "/",
        about: "/about",
        services: "/services",
        blog: "/blog",
        "blog-post": "/blog/meta-ads-strategies-2026",
        contact: "/contact",
        "privacy-policy": "/privacy-policy",
        "terms-of-service": "/terms-of-service",
        "cookie-policy": "/cookie-policy",
        disclaimer: "/disclaimer",
      };
      let href = routes[name] ?? `/${name}`;
      if (hash) href = `${href}#${hash}`;
      return `href="${href}"`;
    }
  );
}

export function getLegacyPolicyInnerHtml(filename: string): string {
  const fullPath = path.join(process.cwd(), "legacy", filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const m = raw.match(
    /<div class="policy-content">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/
  );
  if (!m) {
    throw new Error(`Could not extract policy-content from legacy/${filename}`);
  }
  return rewriteLegacyLinks(m[1]);
}
