"use client";

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";
import Image from "next/image";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function FeedCard({ post }: any) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes?.length || 0);

  const handleLike = async () => {
    setLiked(true);
    setLikes((prev: number) => prev + 1);

    await fetch("/api/like", {
      method: "POST",
      body: JSON.stringify({ post_id: post.id }),
    });
  };

  const getType = () => {
    if (post.type === "challenge") return "🔥 Challenge";
    if (post.type === "reflection") return "🧠 Reflection";
    return "📝 Note";
  };

  const typeStyles = {
    reflection: "bg-blue-50",
    challenge: "bg-orange-50",
    note: "bg-gray-100",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-[2px] transition space-y-3"
    >

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
            {post?.profiles?.avatar_url ? (
              <Image 
                src={post?.profiles?.avatar_url}
                alt={post?.profiles?.name || "User"}
                width={40}
                height={40}
                className="object-cover w-full h-full"
              />
            ) : (
              <div className="w-full h-full bg-gray-300" />
            )}
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900">
              {post?.profiles?.name ?? "Someone"}
            </p>
            <p className="text-xs text-gray-400">
              {getType()} • {formatDistanceToNow(new Date(post.created_at))} ago
            </p>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className={`p-3 rounded-xl ${typeStyles[post.type as keyof typeof typeStyles]}`}>
        <p className="text-sm text-gray-800 leading-relaxed">
          {post.content}
        </p>
      </div>

      {/* ACTIONS */}
      <div className="flex items-center justify-between pt-2 border-t">

        <div className="flex gap-5 text-sm text-gray-500">

          <button
            onClick={handleLike}
            className={`flex items-center gap-1 transition cursor-pointer transform active:scale-95 hover:-translate-y-[1px] ${
              liked ? "text-red-500" : "hover:text-red-500"
            }`}
          >
            ❤️ {likes}
          </button>

          <button className="hover:text-blue-500 cursor-pointer hover:-translate-y-[1px]">
            💬 {post.comments?.length || 0}
          </button>

        </div>

        <button className="text-xs text-gray-400 hover:text-gray-700">
          Encourage
        </button>

      </div>
    </motion.div>
  );
}