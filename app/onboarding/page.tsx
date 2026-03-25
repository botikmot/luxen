"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function Onboarding() {
    
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [focus, setFocus] = useState<string[]>([]);
  const [includeSpiritual, setIncludeSpiritual] = useState(false);
  const [struggle, setStruggle] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleFocus = (value: string) => {
    setFocus((prev) =>
      prev.includes(value)
        ? prev.filter((f) => f !== value)
        : [...prev, value]
    );
  };

  const saveOnboarding = async () => {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase.from("user_onboarding").insert({
      user_id: user.id,
      focus,
      include_spiritual: includeSpiritual,
      struggle,
      completed: true,
    });

    if (!error) router.push("/dashboard");

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">

        {/* STEP 1 */}
        {step === 1 && (
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold">
              A place to grow, love, and become better every day
            </h1>
            <button
              className="w-full bg-black text-white p-3 rounded-xl"
              onClick={() => setStep(2)}
            >
              Get Started
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-semibold">Choose your focus</h2>
            {["stress", "kindness", "discipline", "spiritual"].map((item) => (
              <button
                key={item}
                onClick={() => toggleFocus(item)}
                className={`w-full p-3 rounded-xl border ${
                  focus.includes(item) ? "bg-black text-white" : ""
                }`}
              >
                {item}
              </button>
            ))}
            <button onClick={() => setStep(3)}>Next</button>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-4">
            <h2>Spiritual Preference</h2>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={includeSpiritual}
                onChange={(e) => setIncludeSpiritual(e.target.checked)}
              />
              Include Bible messages
            </label>
            <button onClick={() => setStep(4)}>Next</button>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="space-y-4">
            <h2>What are you struggling with?</h2>
            <textarea
              className="w-full border p-3 rounded-xl"
              value={struggle}
              onChange={(e) => setStruggle(e.target.value)}
            />
            <button
              onClick={saveOnboarding}
              disabled={loading}
              className="w-full bg-black text-white p-3 rounded-xl"
            >
              {loading ? "Saving..." : "Finish"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}