import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDir = path.join(process.cwd(), "app/posts");

export function getAllPosts() {
  const files = fs.readdirSync(postsDir);
  return files.map((file) => {
    const content = fs.readFileSync(path.join(postsDir, file), "utf-8");
    const { data } = matter(content);
    return { slug: file.replace(".md", ""), title: data.title, date: data.date, description: data.description };
  });
}