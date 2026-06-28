"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { FindWorkerResult } from "@/types/agent";

interface FindWorkerFormProps {
  onResult: (result: FindWorkerResult) => void;
  onLoading: (loading: boolean) => void;
  onError: (error: string | null) => void;
}

const EXAMPLES = [
  "Need two people tomorrow to clean overgrown coconut land near Kuttiady",
  "Need electrician near me for wiring issue",
  "Need hotel helper for weekend rush",
  "Need plumber urgently for leaking pipe",
  "Need two workers for unloading materials",
];

export default function FindWorkerForm({ onResult, onLoading, onError }: FindWorkerFormProps) {
  const searchParams = useSearchParams();
  const [input, setInput] = useState(searchParams.get("q") || "");

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      setInput(q);
      handleSubmit(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(description: string) {
    if (!description.trim()) return;
    onLoading(true);
    onError(null);

    try {
      const res = await fetch("/api/find", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: description.trim() }),
      });

      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();
      if (data.error) {
        onError(data.error);
      } else {
        onResult(data as FindWorkerResult);
      }
    } catch {
      onError("Something went wrong. Please try again.");
    } finally {
      onLoading(false);
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Need two people tomorrow to clean overgrown coconut land near Kuttiady."
          className="w-full min-h-[140px] p-5 text-base text-gray-900 placeholder-gray-400 resize-none border-none outline-none focus:ring-0"
          rows={4}
        />
        <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 bg-gray-50/50">
          <span className="text-xs text-gray-400">Describe the job in natural language</span>
          <button
            onClick={() => handleSubmit(input)}
            disabled={!input.trim()}
            className="px-6 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Find Workers
          </button>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-3">Try an example</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => { setInput(ex); handleSubmit(ex); }}
              className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 hover:bg-emerald-50/50 transition-colors text-left max-w-full"
            >
              {ex.length > 45 ? ex.substring(0, 45) + "..." : ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
