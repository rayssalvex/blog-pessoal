import { getPostBySlug } from "../../../lib/posts";
import LikeButton from "../../../components/LikeButton";

export default async function PostPage({ params: paramsPromise }: { params: Promise<{ slug: string }> }) {
  const params = await paramsPromise;
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return <h1 className="text-red-600 font-bold">Post não encontrado</h1>;
  }

  return (
<main className="flex justify-center items-center min-h-screen">
  <article className="prose lg:prose-xl bg-white p-8 rounded-2xl shadow">
    <h4>{post.title}</h4>
    <p className="text-sm text-gray-500">
    </p>
    <div dangerouslySetInnerHTML={{ __html: post.content }} />
    <div className="mt-6">
      <LikeButton />
    </div>
    <div className="text-sm">
          {post.date} - {post.author}
    </div>
  </article>
</main>
  );
}
