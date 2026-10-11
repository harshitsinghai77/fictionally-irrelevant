import { remark } from "remark";
import remarkGfm from "remark-gfm";
import prism from "remark-prism";
import html from "remark-html";

export default async function markdownToHtml(markdown) {
  const result = await remark()
    .use(remarkGfm)
    .use(prism)
    .use(html, { sanitize: false })
    .process(markdown);
  return result.toString();
}
