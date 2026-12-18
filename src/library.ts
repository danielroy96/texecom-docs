import type { MarkdownInstance } from "astro";
export const guides = Object.entries(
  import.meta.glob<
    MarkdownInstance<{
      title: string;
      description: string;
      section: string;
      order: number;
    }>
  >("./guides/*.md", { eager: true }),
)
  .map(([file, page]) => ({
    ...page.frontmatter,
    page,
    slug: file.split("/").pop()!.slice(0, -3),
  }))
  .sort((a, b) => a.order - b.order);
