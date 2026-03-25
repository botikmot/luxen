"use client";

import { useEffect, useState } from "react";
import FeedCard from "@/components/feed/feedCard";
import CreatePost from "@/components/feed/createPost";
import { getPosts } from "@/services/socialService";
import { getCurrentUser } from '@/services/auth'

export default function Feed() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [posts, setPosts] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [user, setUser] = useState<any>(null)

  useEffect(() => {

      const fetchPosts = async () => {
          setLoading(true)
          const rawPosts = await getPosts()
          const userPosts = await rawPosts.json()
          console.log('posts::', userPosts)
          setPosts(userPosts)
          setLoading(false)
      }
      
      fetchPosts()
    
  }, []);

  useEffect(() => {
    const loadUser = async () => {
      const userRes = await getCurrentUser()
      const userData = userRes?.profile ?? {}
      setUser(userData)
    }

    loadUser()
   }, []);


  const filtered = posts.filter(post => {
    const type = post.type ?? "note"; // 👈 default fallback

    return filter === "all" ? true : type === filter;
  });

  return (
    <div className="max-w-2xl mx-auto space-y-5 pb-10">

      {/* 🔥 HEADER */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl text-[#9b6de5] font-semibold">
          Your Growth Community 🌱
        </h1>
        <p className="text-sm text-gray-500">
          Learn, reflect, and grow together
        </p>
      </div>

      <div className="sticky top-0 z-10 bg-gray-50 space-y-3">
        <CreatePost
          user={user} 
          onPost={
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (newPost: any) => setPosts(prev => [newPost, ...prev])
        } />
      </div>
      
      {/* 🎛 FILTERS */}
      <div className="flex justify-center gap-2 flex-wrap">
        {["all", "challenge", "reflection", "note"].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1 rounded-full text-xs border cursor-pointer transition ${
              filter === type
                ? "bg-[#492584] text-white"
                : "bg-white text-gray-500 hover:bg-gray-100"
            }`}
          >
            {type === "all" && "All"}
            {type === "challenge" && "🔥 Challenges"}
            {type === "reflection" && "🧠 Reflections"}
            {type === "note" && "📝 Notes"}
          </button>
        ))}
      </div>

      {/* 📰 FEED */}
      {loading ? (
        <div className="space-y-4">
          <div className="space-y-4">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-100 h-28 rounded-2xl" />
            ))}
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center text-gray-500">
          No activity yet. Be the first to grow 🌱
        </p>
      ) : (
        filtered.map(post => (
          <FeedCard key={post.id} post={post} />
        ))
      )}
    </div>
  );
}