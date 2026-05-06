"use server"

import { cookies } from "next/headers"
import { redis } from "./redis"

export async function handleClickOnLikeButton(slug: string, action: string) {
  const cookieStore = await cookies()

  switch (action) {
    case 'likePost':
      await redis.incr(`liked:${slug}`)
      cookieStore.set(`liked:${slug}`, "true")

      break
    case 'dislikePost':
      await redis.decr(`liked:${slug}`)
      cookieStore.delete(`liked:${slug}`)

      break
    default:
      console.error('Ação inválida')
  }
}

export async function incrViewAction(slug: string) {
  const cookieStore = await cookies()
  const isPostViewed = !!cookieStore.get(`viewed:${slug}`)

  if (!isPostViewed) {
    await redis.incr(`views:${slug}`)
    cookieStore.set(`viewed:${slug}`, 'true')
  }
}