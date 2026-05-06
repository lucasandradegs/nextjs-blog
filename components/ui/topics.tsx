import Link from "next/link"

import { getAllPosts } from "../../lib/posts"

export default function Topics() {
  const posts = getAllPosts()

  return (
    <section className="flex flex-col gap-5">
      <div>
        <h2 className="font-gliker text-xl">Tópicos</h2>
        <span className="text-xs text-zinc-400">tudo que estudei até aqui</span>
      </div>
      <ul className="flex flex-col">
        {posts.map(post => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="flex items-center justify-between group py-3 border-b border-zinc-100 hover:border-zinc-300 transition-colors"
            >
              <span className="text-sm group-hover:text-zinc-500 transition-colors">
                {post.title as string}
              </span>
              <span className="text-xs text-zinc-400 tabular-nums">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}