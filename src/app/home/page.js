"use client";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function HomeFeed() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const posts = [
    {
      id: 1,
      username: "alex_dev",
      userImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
      postImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
      likes: 124,
      caption: "Building cool stuff with Next.js and Firebase! 🚀",
      time: "2 HOURS AGO"
    }
  ];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.push("/login");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-black text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-black text-white">
      <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col justify-between border-r border-[#262626] p-6">
        <div>
          <h1 className="mb-8 text-2xl font-bold italic">Instagram</h1>
          <nav className="flex flex-col gap-6">
            <button className="flex items-center gap-4 text-sm font-semibold text-white">
              <span>🏠</span> Home
            </button>
            <button className="flex items-center gap-4 text-sm font-semibold text-gray-400 hover:text-white">
              <span>🔍</span> Search
            </button>
          </nav>
        </div>

        <div>
          <p className="mb-2 truncate text-xs text-gray-400">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="w-full rounded bg-red-600/20 py-2 text-xs font-semibold text-red-500 hover:bg-red-600/30"
          >
            Log out
          </button>
        </div>
      </aside>

      <main className="ml-64 flex flex-1 justify-center py-8">
        <div className="w-full max-w-[470px] space-y-6">
          {posts.map((post) => (
            <article key={post.id} className="border-b border-[#262626] pb-6">
              <div className="mb-3 flex items-center gap-3">
                <img
                  src={post.userImage}
                  alt={post.username}
                  className="h-8 w-8 rounded-full object-cover"
                />
                <span className="text-sm font-semibold">{post.username}</span>
              </div>

              <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-sm border border-[#262626]">
                <img
                  src={post.postImage}
                  alt="Post content"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold">{post.likes} likes</p>
                <p className="text-sm">
                  <span className="mr-2 font-semibold">{post.username}</span>
                  {post.caption}
                </p>
                <p className="text-[10px] text-gray-400">{post.time}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
