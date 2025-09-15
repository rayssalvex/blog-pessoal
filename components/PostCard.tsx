import Link from "next/link";

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
};

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white border p-6 rounded-2xl shadow hover:shadow-lg transition">
      <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
      <p className="mt-3 text-gray-700">{post.excerpt}</p>

      <Link
        href={`/posts/${post.slug}`}
        className="text-purple-700 hover:underline mt-4 inline-block"
      >
        Ler mais →
      </Link>
        <p className="mt-4 text-sm text-gray-500">{post.date}</p>
    </div>
  );
}
