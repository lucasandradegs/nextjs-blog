"use client"

import { useState } from "react"
import { ThumbsUp } from "../animate-ui/icons/thumbs-up"
import { AnimateIcon } from "../animate-ui/icons/icon"
import { handleClickOnLikeButton } from "@/lib/actions"
import confetti from "canvas-confetti"

export default function LikePostButton({ initialState, initialLikeCount, slug }: {
  initialState: boolean
  initialLikeCount: number
  slug: string
}) {
  const [isLiked, setIsLiked] = useState(initialState)
  const [likesCount, setLikesCount] = useState(initialLikeCount)
  const [loading, setLoading] = useState(false)

  const action = isLiked ? 'dislikePost' : 'likePost'

  const handleConfettiOnLike = () => {
    if (action !== 'likePost') return null

    const audio = new Audio('/sounds/confetti-pop.mp3')
    audio.volume = 0.5
    audio.play()

    const end = Date.now() + 3 * 1000
    const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"]
    const frame = () => {
      if (Date.now() > end) return
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        startVelocity: 60,
        origin: { x: 0, y: 0.5 },
        colors: colors,
      })
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        startVelocity: 60,
        origin: { x: 1, y: 0.5 },
        colors: colors,
      })
      requestAnimationFrame(frame)
    }
    frame()
  }


  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-xs text-zinc-400">
        {isLiked ? "Obrigado pelo like!" : "Gostou do post?"}
      </p>
      <AnimateIcon animateOnHover>
        <button
          disabled={loading}
          onClick={async () => {
            handleConfettiOnLike()
            setIsLiked(!isLiked)
            setLikesCount(prev => isLiked ? prev - 1 : prev + 1)
            setLoading(true)
            await handleClickOnLikeButton(slug, action)
            setLoading(false)
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-all duration-200 cursor-pointer ${isLiked
            ? "bg-green-50 border-green-200 text-green-400"
            : "bg-white border-zinc-200 text-zinc-400 hover:border-zinc-300 hover:text-zinc-600"
            }`}
        >
          <ThumbsUp />
          <span className="tabular-nums">{likesCount}</span>
        </button>
      </AnimateIcon>
    </div>
  )
}