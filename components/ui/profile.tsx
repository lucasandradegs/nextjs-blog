import Image from "next/image";

export default function Profile() {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="https://github.com/lucasandradegs.png"
        alt="Foto do autor do Blog (Lucas Andrade)"
        width={44}
        height={44}
        className="rounded-full ring-1 ring-zinc-200"
        priority
      />
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium leading-none">Lucas Andrade</span>
        <span className="text-xs text-zinc-500 leading-none">Desenvolvedor Frontend @iCasei</span>
      </div>
    </div>
  )
}