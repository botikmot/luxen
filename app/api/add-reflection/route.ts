import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  const { log_id, reflection } = await req.json();
  const aiApiUrl = process.env.NEXT_PUBLIC_OLLAMA_API_URL
   // 1️⃣ Get log + onboarding
  const { data: log } = await supabaseAdmin
    .from("daily_logs")
    .select("*")
    .eq("id", log_id)
    .single();

    console.log('log::', log)

  const { data: onboarding } = await supabaseAdmin
    .from("user_onboarding")
    .select("*")
    .eq("user_id", log.user_id)
    .single();

  // 2️⃣ Save reflection first
  await supabaseAdmin
    .from("daily_logs")
    .update({ reflection })
    .eq("id", log_id);

  // 3️⃣ Build AI prompt
  const prompt = `
You are a kind and wise life coach.

User reflection:
"${reflection}"

User focus:
${onboarding.focus.join(", ")}

Respond with:
{
  "feedback": "short encouraging response",
  "insight": "1 helpful insight"
}

Rules:
- Be human and supportive
- Not robotic
- Keep it short
`;

  try {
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
    const full = JSON.parse(raw);

    const cleaned = full.response.replace(/```json|```/g, "").trim();
    let parsed;

    try {
      parsed = JSON.parse(cleaned);
    } catch {
      parsed = { feedback: cleaned, insight: "" };
    }

    const finalFeedback = `${parsed.feedback}\n\n💡 ${parsed.insight}`;
    console.log('finalFeedback::', finalFeedback)

    // 4️⃣ Save AI feedback
    await supabaseAdmin
      .from("daily_logs")
      .update({ ai_feedback: finalFeedback })
      .eq("id", log_id);

    return NextResponse.json({
      success: true,
      feedback: finalFeedback,
    });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "AI failed" }, { status: 500 });
  }
}