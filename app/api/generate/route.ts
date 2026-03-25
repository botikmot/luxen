import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(req: Request) {
  
  const url = new URL(req.url);
  const userId = url.searchParams.get("user_id");
  const aiApiUrl = process.env.NEXT_PUBLIC_OLLAMA_API_URL

  console.log('userID::', userId)

  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // 2️⃣ Check onboarding
  const { data: onboarding } = await supabaseAdmin
    .from("user_onboarding")
    .select("*")
    .eq("user_id", userId)
    .single();

    console.log('All rows:', onboarding)

  if (!onboarding) return NextResponse.json({ error: "No onboarding" }, { status: 400 });

  // 3️⃣ Check today's log
  //const today = new Date().toISOString().split("T")[0];
  const today = new Date().toLocaleDateString("en-CA"); 

  const { data: logs, error } = await supabaseAdmin
    .from("daily_logs")
    .select("*")
    .eq("user_id", userId);

  if (error) {
    console.error("Supabase error:", error);
  }
  console.log('today:', today)
  console.log('logs:', logs)
  const todayLog = logs?.find(log => {
    //const logDate = new Date(log.created_at).toISOString().split("T")[0];
    //const logDate = new Date(log.created_at).toLocaleDateString("en-CA");
    console.log('logDate:', log.log_date)
    return log.log_date === today;
  });

  console.log('todayLog:', todayLog)

  if (todayLog) return NextResponse.json(todayLog); // already generated

  // 4️⃣ Build AI prompt
  const prompt = `
You are a personal growth AI coach.
User Profile:
- Focus: ${onboarding.focus.join(", ")}
- Struggle: ${onboarding.struggle}
- Spiritual: ${onboarding.include_spiritual ? "Yes" : "No"}

Generate JSON ONLY:
{
  "message": "motivational message WITHOUT Bible verse text",
  "challenge": "daily actionable step",
  "question": "reflection question",
  "verse": ${
    onboarding.include_spiritual
      ? `{
          "reference": "Bible verse reference (e.g. Ephesians 4:32)",
          "text": "ONE short sentence summarizing the core meaning of the verse (NOT the full scripture, simple and clear)"
        }`
      : "null"
  }
}

Rules:
- Do NOT include the verse inside the message
- Keep message human, short, encouraging
- Verse should be separate
`;

  try {
    // 5️⃣ Call your Ollama endpoint
    const aiRes = await fetch(`${aiApiUrl}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        model: "deepseek-r1:8b",
        prompt,
        stream: false,
        options: {
                temperature: 0.3
            }
       }),
    });
    const raw = await aiRes.text();
    const fullRes = JSON.parse(raw);
    let aiData;
    try {
        let cleaned = fullRes.response.trim();
        cleaned = cleaned.replace(/```json|```/g, "").trim();
         // try parsing JSON
        aiData = JSON.parse(cleaned);
    } catch {
    // fallback if AI returned plain text
       aiData = { message: fullRes?.response ?? raw, challenge: "", question: "" };
    }
    
    // If AI returns plain text, try to parse JSON
    if (typeof aiData === "string") {
      try { aiData = JSON.parse(aiData); } catch { aiData = { message: aiData, challenge: "", question: "" }; }
    }
    console.log('aiData result:: ',aiData)
    // 6️⃣ Save to daily_logs
    await supabaseAdmin.from("daily_logs").insert({
      user_id: userId,
      message: aiData.message,
      challenge: aiData.challenge,
      question: aiData.question,
      verse: aiData.verse,
      log_date: today,
    });

    return NextResponse.json(aiData);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "AI generation failed" }, { status: 500 });
  }
}