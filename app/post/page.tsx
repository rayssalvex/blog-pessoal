// app/posts/page.tsx
import { getAllPosts } from "../../lib/posts";
import PostCard from "../../components/PostCard";

export default async function PostsPage() {
  const posts = await getAllPosts();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">📚 Todos os Posts</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
