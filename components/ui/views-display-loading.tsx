export default function ViewsDisplayLoading() {
  return (
    <span className="flex items-center gap-2 text-xs tabular-nums">
      <span className="relative flex h-1.5 w-1.5">
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-zinc-200" />
      </span>
      <span className="inline-block h-3.5 w-20 rounded bg-zinc-100 animate-pulse" />
    </span>
  )
}
