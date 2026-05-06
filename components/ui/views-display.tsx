import { redis } from "@/lib/redis"

export default async function ViewsDisplay({ slug }: { slug: string }) {
  const viewerCount = await redis.get(`views:${slug}`)
  const count = Number(viewerCount)

  return (
    <span className="flex items-center gap-2 text-xs text-zinc-400 tabular-nums">
      <span className="relative flex h-1.5 w-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
      </span>
      {count} {count === 1 ? "visualização" : "visualizações"}
    </span>
  )
}
