import { cookies } from "next/headers";
import { redis } from "@/lib/redis";
import LikePostButton from "./like-post-button";

export default async function LikePostButtonWrapper({ slug }: { slug: string }) {
  const cookieStore = await cookies()
  const isPostLiked = !!cookieStore.get(`liked:${slug}`)
  const likesCount = Number(await redis.get(`liked:${slug}`)) || 0

  return <LikePostButton initialState={isPostLiked} initialLikeCount={likesCount} slug={slug} />
}