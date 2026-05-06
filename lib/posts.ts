import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDir = path.join(process.cwd(), "/posts");

export function getAllPosts() {
  const files = fs.readdirSync(postsDir);
  return files
    .map((file) => {
      const content = fs.readFileSync(path.join(postsDir, file), "utf-8");
      const { data } = matter(content);
      return { slug: file.replace(".md", ""), title: data.title as string, date: data.date as string, description: data.description as string };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}