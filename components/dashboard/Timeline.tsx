"use client";

import { useEffect, useState } from "react";
import { getTimeline } from "@/services/dashboardService";

export default function Timeline() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [logs, setLogs] = useState<any[]>([]);
  
  useEffect(() => {
    const load = async () => {
      const res = await getTimeline();
      const data = await res.json();
      setLogs(data);
      //const verse = JSON.parse(data.verse)
      console.log('data:',data)
      //setReference(verse)
    };

    load();
  }, []);
 

  if (!logs.length) return <p>No journal entries yet.</p>;

  return (
    <div className="space-y-4 max-h-[calc(100vh-18rem)] overflow-y-auto">      
      {logs.map((log) => (
        <div key={log.id} className="border rounded-xl p-4 mr-2 bg-white space-y-2">
          
          {/* 📅 Date */}
          <p className="text-xs text-gray-500">
            {new Date(log.created_at).toDateString()}
          </p>

          {/* 💡 Message */}
          <p className="text-sm">{log.message}</p>

          {/* 📖 Verse */}
          {log.verse && (
            <div>
              <p className="text-xs text-gray-500 text-right">
                — {JSON.parse(log.verse || "{}")?.text} [
                  <span className="text-[10px] text-gray-400">
                    {JSON.parse(log.verse || "{}")?.reference}
                  </span>
                ]
              </p>
            </div>
          )}

          {/* 🎯 Challenge */}
          <div>
            <p className={`${log.completed ? 'text-green-800' : ''} text-sm`}>
              🔥 {log.challenge}
            </p>
          </div>

          {/* 🧠 Reflection */}
          {log.reflection && (
            <div className="bg-gray-50 p-2 rounded">
              <p className="text-xs text-gray-500">Reflection</p>
              <p className="text-sm">{log.reflection}</p>
            </div>
          )}

          {log.ai_feedback && (
            <div className="bg-blue-50 p-2 rounded">
              <p className="text-xs text-gray-500">Coach</p>
              <p className="text-sm">{log.ai_feedback}</p>
            </div>
          )}

          {/* 📝 Note */}
          {log.note && (
            <div className="bg-gray-50 p-2 rounded">
              <p className="text-xs text-gray-500">Note</p>
              <p className="text-sm">{log.note}</p>
            </div>
          )}

        </div>
      ))}
    </div>
  );
}