import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

export const markAsDone = async (log_id: string) => {
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    if (!log_id) return NextResponse.json({ error: "Missing log_id" }, { status: 400 });

    const { data, error } = await supabase
        .from("daily_logs")
        .update({ completed: true })
        .eq("id", log_id)
        .select();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

   return NextResponse.json({ success: true, log: data });
}


export const addReflection = async (log_id: string, reflection: string) => {
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    if (!log_id) return NextResponse.json({ error: "Missing log_id" }, { status: 400 });

    const { data, error } = await supabase
        .from("daily_logs")
        .update({ reflection })
        .eq("id", log_id)
        .select()
        .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ success: true, data });
}

export const addNote = async (log_id: string, note: string) => {
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    if (!log_id) return NextResponse.json({ error: "Missing log_id" }, { status: 400 });

    const { data, error } = await supabase
        .from("daily_logs")
        .update({ note })
        .eq("id", log_id)
        .select()
        .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ success: true, data });
}

export const getTimeline = async () => {
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data, error } = await supabase
        .from("daily_logs")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);

}

export const getStreak = async () => {
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data: logs } = await supabase
        .from("daily_logs")
        .select("created_at, completed")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    const safeLogs = logs ?? [];
    
    let streak = 0;
    let lastDate: string | null = null;

    for (const log of safeLogs) {
        if (!log.completed) break;

        const date = new Date(log.created_at).toDateString();

        if (!lastDate) {
            streak++;
            lastDate = date;
            continue;
        }

        const prev = new Date(lastDate);
        const curr = new Date(date);

        const diff = (prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24);

        if (diff === 1) {
            streak++;
            lastDate = date;
        } else {
            break;
        }
    }

    return NextResponse.json({ streak });
}