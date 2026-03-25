"use client";

import { useState } from "react";
import { createPost } from "@/services/socialService";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import Image from "next/image";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function CreatePost({ onPost, user }: any) {
  const [content, setContent] = useState("");
  const [type, setType] = useState("reflection");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  const handlePost = async () => {
    if (!content.trim()) return;
    setLoading(true);

    const res = await createPost(content, type);
    const newPost = await res.json();

    // 🔥 attach current user profile
    const enrichedPost = {
      ...newPost,
      profiles: user,
    };

    setContent("");
    setLoading(false);
    onPost(enrichedPost);
  };
  
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md border space-y-4">

      {/* TOP */}
      <div className="flex gap-3 items-start">
        <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
          {user?.avatar_url ? (
            <Image 
              src={user.avatar_url}
              alt={user.name || "User"}
              width={40}
              height={40}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="w-full h-full bg-gray-300" />
          )}
        </div>

        <Textarea
          onFocus={() => setFocused(true)}
          placeholder="Share your growth today..."
          className="flex-1 resize-none border-0 focus-visible:ring-0 text-sm"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      {/* TYPE SELECTOR */}
      {focused && (
        <div className="flex gap-2">
          {[
            { key: "reflection", label: "🧠 Reflection" },
            { key: "challenge", label: "🔥 Challenge" },
            { key: "note", label: "📝 Note" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setType(t.key)}
              className={`px-3 py-1 text-xs rounded-full border transition active:scale-95 cursor-pointer ${
                type === t.key
                  ? "bg-[#9b6de5] text-white"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      {/* ACTION */}
      <div className="flex justify-end">
        <Button
          onClick={handlePost}
          disabled={loading}
          className="bg-[#9b6de5] hover:bg-[#492584] text-white rounded-xl px-12 cursor-pointer"
        >
          {loading ? "Sharing..." : "Post"}
        </Button>
      </div>
    </div>
  );
}