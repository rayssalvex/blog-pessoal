import Image from "next/image";
import { assets } from "../assets/assets";

export default function AboutPage() {
  return (
    <section className="bg-white p-8 rounded-2xl shadow">
      <h1 className="text-3xl font-bold mb-4 text-center">Sobre Mim 🌙</h1>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        <Image
          src={assets.rayssa_foto}
          alt="Foto de Rayssa Alves"
          width={300}
          height={200}
          className="rounded-full object-cover shadow-lg"
        />

        <div className="text-center md:text-left">
          <p className="mb-4">
            Olá! Me chamo{" "}
            <span className="font-semibold">Rayssa Alves</span>, sou
            desenvolvedora fullstack e este é o meu blog pessoal criado com
            Next.js e estilizado com Tailwind CSS.
          </p>

          <p className="mb-4">
            Comecei meus estudos em Desenvolvimento em 2023, quando estava com
            18 anos e concluindo o ensino médio. Participei de um projeto social
            local na minha cidade, que me proporcionou mais de 700 horas (cerca
            de um ano) de introdução ao mundo da programação. Durante esse
            período, aprendi o básico do desenvolvimento frontend e backend.
            Hoje tenho experiência com JavaScript, C# e .NET, React, TypeScript,
            Tailwind CSS, além de HTML e CSS.
          </p>

          <p className="mb-4">
            Atualmente, meu foco é continuar adquirindo conhecimento na área e
            aprimorar as habilidades que já possuo. Isso me trouxe a oportunidade
            de participar da Trilha de Desenvolvimento de Software da Koru, em
            parceria com o Grupo O Boticário, onde sigo estudando no momento.
          </p>

          <p className="mb-4">
            Fora da programação, sou irmã do meio de duas meninas, apaixonada
            por livros de todos os gêneros (confiram meu post de recomendações de
            leitura 📚), academia (num nível quase obsessivo 💪) e, claro, por
            codar — principalmente no frontend.
          </p>

          <p>
            Se quiser trocar uma ideia sobre tecnologia, livros ou qualquer um
            desses assuntos, você pode me encontrar no{" "}
            <a
              href="https://github.com/rayssalvex"
              className="text-purple-600 underline hover:text-blue-800"
            >
              GitHub
            </a>
            ,{" "}
            <a
              href="https://www.linkedin.com/in/rayssa-santos-alves"
              className="text-purple-600 underline hover:text-blue-800"
            >
              LinkedIn
            </a>{" "}
            e no{" "}
            <a
              href="https://www.instagram.com/rayssalvex/"
              className="text-purple-600 underline hover:text-blue-800"
            >
              Instagram
            </a>
            . 🙂
          </p>
        </div>
      </div>
    </section>
  );
}
