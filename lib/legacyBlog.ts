import fs from "fs";
import path from "path";
import { rewriteLegacyLinks } from "./legacyPolicy";

export function getLegacyBlogArticleInnerHtml(): string {
  const fullPath = path.join(process.cwd(), "legacy", "blog-post.html");
  const raw = fs.readFileSync(fullPath, "utf8");
  const m = raw.match(
    /<div class="blog-post__content">([\s\S]*?)<\/div>\s*<!-- Tags -->/
  );
  if (!m) {
    throw new Error("Could not extract blog-post__content from legacy blog-post.html");
  }
  return rewriteLegacyLinks(m[1]);
}
