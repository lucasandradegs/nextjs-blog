import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { redis } from "@/lib/redis";

export default async function NotFound() {
  const allPosts = getAllPosts();

  const topPosts = await (async () => {
    if (allPosts.length === 0) return [];
    const counts = await redis.mget<(number | null)[]>(
      ...allPosts.map((p) => `views:${p.slug}`)
    );
    return allPosts
      .map((post, i) => ({ ...post, views: Number(counts[i]) || 0 }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 4);
  })();

  return (
    <div className="bg-zinc-50 text-black px-5 md:px-12 font-poppins min-h-screen">
      <main className="w-full max-w-6xl flex flex-col gap-10 mx-auto py-16 md:py-28">
        <div className="flex flex-col gap-4">
          <span className="font-gliker text-[120px] md:text-[180px] leading-none text-zinc-200 select-none">
            404
          </span>
          <div className="-mt-6 md:-mt-12 flex flex-col gap-2">
            <h1 className="font-gliker text-2xl md:text-3xl">
              Esse tópico parece que não existe...
            </h1>
            <p className="text-zinc-500 max-w-md text-sm">
              Ou ainda não escrevi sobre ele. Como esse blog é basicamente a
              minha memória em texto, talvez ele ainda esteja na fila de estudos.
            </p>
          </div>
        </div>
        <div className="w-full h-px bg-zinc-200" />
        <div className="flex flex-col md:flex-row gap-10 md:gap-16">
          <div className="flex flex-col gap-5 flex-1">
            <div>
              <h2 className="font-gliker text-xl">Posts mais visitados</h2>
              <span className="text-xs text-zinc-400">os que as pessoas mais leram</span>
            </div>
            <ul className="flex flex-col">
              {topPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center justify-between group py-3 border-b border-zinc-100 hover:border-zinc-300 transition-colors"
                  >
                    <span className="text-sm group-hover:text-zinc-500 transition-colors">
                      {post.title}
                    </span>
                    <span className="text-xs text-zinc-400 tabular-nums">
                      {post.views} {post.views === 1 ? "visualização" : "visualizações"}
                    </span>
                  </Link>
                </li>
              ))}
              {topPosts.length === 0 && (
                <li className="text-sm text-zinc-400 py-3">
                  Nenhum post por enquanto.
                </li>
              )}
            </ul>
          </div>
          <div className="flex flex-col gap-5 flex-1">
            <div>
              <h2 className="font-gliker text-xl">Sugira um tópico</h2>
              <span className="text-xs text-zinc-400">me diz o que você quer que eu estude</span>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-sm text-zinc-500">
                Se você caiu aqui procurando algo específico, me conta. Não
                prometo nada, mas talvez vire um post quando eu chegar nesse assunto.
              </p>
              <div className="flex flex-col gap-2 mt-2">
                <input
                  type="text"
                  disabled
                  placeholder="ex: Generators em JavaScript"
                  className="w-full border border-zinc-200 bg-zinc-50 rounded px-4 py-3 text-sm placeholder:text-zinc-300 cursor-not-allowed opacity-60"
                />
                <button
                  type="button"
                  disabled
                  className="w-full bg-zinc-200 text-zinc-400 text-sm py-3 rounded font-medium cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Enviar sugestão
                  <span className="text-[11px] bg-zinc-300 text-zinc-500 px-1.5 py-0.5 rounded font-normal">
                    em breve
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-px bg-zinc-200" />
        <Link
          href="/"
          className="text-sm text-zinc-400 hover:text-zinc-800 transition-colors w-fit"
        >
          ← voltar para o início
        </Link>
      </main>
    </div>
  );
}