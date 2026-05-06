import fs from "fs"
import path from "path"
import matter from "gray-matter"
import Link from "next/link"
import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import { cacheLife } from "next/cache"

import { getAllPosts } from "@/lib/posts"
import { components } from "@/components/ui/blog-components"
import LikePostButtonWrapper from "@/components/ui/like-post-button-wrapper"
import LikePostButtonLoading from "@/components/ui/like-post-button-loading"
import IncrView from "@/components/ui/incrView"
import ViewsDisplay from "@/components/ui/views-display"
import ViewsDisplayLoading from "@/components/ui/views-display-loading"

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

async function getPost(slug: string) {
  "use cache"
  cacheLife("max")
  const filePath = path.join(process.cwd(), "posts", `${slug}.md`)
  const file = fs.readFileSync(filePath, "utf-8")
  const { content, data } = matter(file)
  return { content, data }
}

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await props.params
  const isValidPost = !!getAllPosts().find((post) => post.slug === slug)
  if (!isValidPost) return { title: "Post não encontrado" }

  const { data } = await getPost(slug)
  return {
    title: data.title as string,
    description: (data.description as string) ?? undefined,
    openGraph: {
      title: data.title as string,
      description: (data.description as string) ?? undefined,
      type: "article",
      publishedTime: new Date(data.date as string).toISOString(),
    },
  }
}

export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params
  const slug = params.slug

  // Verificação de segurança antes de tentar alguma operação que pode quebrar
  // princípio de fail fast, validar os pré-requisitos (no caso, o post existir)
  // antes de executar a lógica principal
  // A princípio, pensei em validar o post direto pelo readFileSync, mas não
  // seria uma boa prática
  const isValidPost = !!getAllPosts().find(post => post.slug === slug)

  // Early return, o next já deixa um return implicito para essa validação
  if (!isValidPost) {
    notFound()
  }

  const { content, data } = await getPost(slug)

  const formattedDate = new Date(data.date).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  return (
    <div className="bg-zinc-50 text-black px-5 md:px-12 font-poppins min-h-screen">
      <main className="w-full max-w-2xl flex flex-col gap-8 mx-auto py-16 md:py-24">
        <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-800 transition-colors w-fit">
          ← voltar para o início
        </Link>
        <div className="flex flex-col gap-3">
          <span className="text-xs text-zinc-400">{formattedDate}</span>
          <h1 className="font-gliker text-3xl md:text-4xl leading-tight">
            {data.title}
          </h1>
          {data.description && (
            <p className="text-zinc-500 text-sm">{data.description}</p>
          )}
        </div>
        <div className="w-full h-px bg-zinc-200" />
        <article>
          <MDXRemote source={content} components={components} />
        </article>
        <div className="w-full h-px bg-zinc-200" />
        <div className="flex justify-center py-2">
          <Suspense fallback={<LikePostButtonLoading />}>
            <LikePostButtonWrapper slug={slug} />
          </Suspense>
        </div>
        <div className="w-full h-px bg-zinc-200" />
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-800 transition-colors">
            ← voltar para o início
          </Link>
          <IncrView slug={slug} />
          <Suspense fallback={<ViewsDisplayLoading />}>
            <ViewsDisplay slug={slug} />
          </Suspense>
        </div>
      </main>
    </div>
  )
}
