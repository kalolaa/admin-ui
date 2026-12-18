
import { useEffect, useState } from "react";
import { getPosts } from "./Services.jsx";
import PostCard from "./PostCard.jsx";

function Exercise() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch (error) {
        console.error("Gagal menampilkan post:", error.message);
      }
    };

    fetchPosts();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8 sm:px-6">
      <h1 className="mb-8 text-center text-3xl font-bold text-blue-700">
        Post Cards
      </h1>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            title={post.title}
            body={post.body}
          />
        ))}
      </section>
    </main>
  );
}

export default Exercise;
