import Profile from "../components/ui/profile";
import Topics from "../components/ui/topics";

export default function Home() {
  return (
    <div className="bg-zinc-50 text-black px-5 md:px-12 font-poppins min-h-screen">
      <main className="w-full max-w-2xl flex flex-col gap-12 mx-auto py-16 md:py-24">
        <div className="flex flex-col gap-3">
          <h1 className="font-gliker text-4xl md:text-5xl leading-tight">
            Blog pessoal<br />Javascript e React
          </h1>
          <p className="text-zinc-500 text-sm">
            É uma base de estudos (minhas memórias) e a forma que eu entendi sobre um assunto, não trate como uma fonte da verdade!
          </p>
        </div>
        <div className="w-full h-px bg-zinc-200" />
        <div className="flex flex-col gap-5">
          <Profile />
          <p className="text-zinc-700 text-[15px] leading-relaxed">
            Resolvi criar esse blog para colocar o que eu estudei e aprendi, em forma de texto um texto escrito por mim, da forma que eu penso.{" "}
            <strong className="text-black">Isso é um acesso à minha memória.</strong>{" "}
            Nem tudo que eu escrevo aqui vai estar 100% certo, é a minha forma de estudar e poder dividir a forma que eu penso.
            Tenho vontade de um dia poder ensinar programação, e esse pode ser um excelente ponto de partida.
          </p>
          <p className="text-zinc-500 text-sm italic">
            Seja quem for que leia e consiga entender algo que não estava claro, já significa muito para mim!
          </p>
        </div>
        <div className="w-full h-px bg-zinc-200" />
        <Topics />
      </main>
    </div>
  );
}
