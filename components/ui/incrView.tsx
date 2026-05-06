"use client"

import { incrViewAction } from "@/lib/actions"
import { useEffect } from "react"

export default function IncrView({ slug }: { slug: string }) {
  useEffect(() => {
    incrViewAction(slug)
  }, [slug])

  return null
}