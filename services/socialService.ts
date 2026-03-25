import { supabase, supabaseAdmin } from "@/lib/supabase";
import { NextResponse } from "next/server";

export const createPost = async (content: string, type: string) => {
    if (!content) {
        return NextResponse.json({ error: "Content required" }, { status: 400 });
    }
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data, error } = await supabase
        .from("posts")
        .insert({
        user_id: user.id,
        content,
        type,
        })
        .select()
        .single();

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);

}

export const getPosts = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await supabaseAdmin
    .from("posts")
    .select(`
      id,
      content,
      type,
      created_at,
      profiles (
        id,
        name,
        avatar_url
      ),
      reactions (
        id,
        type,
        user_id
      ),
      comments (
        id,
        content,
        created_at,
        user_id,
        profiles (
          id,
          name,
          avatar_url
        )
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const formatted = data.map((post) => {
    const reactions = post.reactions || [];
    const comments = post.comments || [];

    return {
      ...post,
      reactionCount: reactions.length,
      commentCount: comments.length,
      userReaction: reactions.find(r => r.user_id === user.id)?.type || null,
    };
  });

  return NextResponse.json(formatted);
};