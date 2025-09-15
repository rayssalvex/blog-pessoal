// app/page.tsx
import Link from "next/link";
import Image from "next/image";
import { getAllPosts } from "../lib/posts";
import PostCard from "../components/PostCard";
import Highlights from "../components/Highlights";
import {assets} from './assets/assets'

export default async function HomePage() {
  const posts = await getAllPosts();
  const latestPosts = posts.slice(0, 4);

  return (
    <div className="text-center space-y-12">
      <section className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-lg">
        <Image
          src={assets.header}
          alt="Imagem de destaque do blog"
          fill
          priority
          className="object-cover"
        />
      </section>

      <section className="py-12 bg-white rounded-2xl shadow-md">
        <h1 className="text-5xl font-extrabold mb-4">
          ✨ Bem-vindo ao meu Blog ✨
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Aqui compartilho minhas ideias, descobertas e paixões — seja sobre leitura,
          programação, estudos ou reflexões pessoais. 🚀📚
        </p>
      </section>

      <Highlights />

      <section>
        <h2 className="text-3xl font-semibold mb-8">📌 Últimos Posts</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {latestPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/post"
            className="inline-block bg-purple-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition"
          >
            Ver todos os posts →
          </Link>
        </div>
      </section>

      <section className="py-12 bg-white rounded-2xl shadow-inner">
        <h2 className="text-2xl font-bold mb-4">💌 Vamos nos conectar?</h2>
        <p className="text-gray-700 mb-6">
          Me siga nas redes sociais e acompanhe as próximas novidades do blog.
        </p>
        <Link
          href="/about"
          className="bg-purple-900 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          Saiba mais sobre mim
        </Link>
      </section>
    </div>
  );
}
