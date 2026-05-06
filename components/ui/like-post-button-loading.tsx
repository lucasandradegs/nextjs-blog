export default function LikePostButtonLoading() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="h-3.5 w-28 bg-zinc-100 rounded animate-pulse" />
      <div className="h-10 w-20 rounded-full bg-zinc-100 animate-pulse" />
    </div>
  )
}
