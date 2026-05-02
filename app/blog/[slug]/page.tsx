import { getAllPosts } from "@/app/lib/posts"
import fs from "fs"
import matter from "gray-matter"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import Link from "next/link"

const components = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="font-gliker text-3xl mt-10 mb-4" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="font-gliker text-2xl mt-10 mb-3 pb-2 border-b border-zinc-200" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="font-gliker text-xl mt-8 mb-2" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-zinc-700 leading-relaxed mb-5 text-[15px]" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="text-black font-semibold" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code className="bg-zinc-100 text-zinc-800 px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className="bg-zinc-900 text-zinc-100 p-5 rounded-lg overflow-x-auto mb-5 text-sm leading-relaxed" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-2 border-zinc-300 pl-5 text-zinc-500 italic my-5" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc list-outside pl-5 space-y-1.5 mb-5 text-zinc-700 text-[15px]" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal list-outside pl-5 space-y-1.5 mb-5 text-zinc-700 text-[15px]" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  a: ({ href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} className="text-zinc-900 underline underline-offset-2 decoration-zinc-300 hover:decoration-zinc-700 transition-all" {...props} />
  ),
  hr: () => <hr className="border-zinc-200 my-8" />,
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

  const file = fs.readFileSync(`app/posts/${slug}.md`, "utf-8")
  const { content, data } = matter(file)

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
        <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-800 transition-colors w-fit">
          ← voltar para o início
        </Link>
      </main>
    </div>
  )
}