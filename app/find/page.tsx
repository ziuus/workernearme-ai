"use client";

import { useState, Suspense } from "react";
import { FindWorkerResult } from "@/types/agent";
import FindWorkerForm from "@/components/FindWorkerForm";
import FindWorkerResultView from "@/components/FindWorkerResult";

function FindContent() {
  const [result, setResult] = useState<FindWorkerResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Find Nearby Workers
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Describe the work you need
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Tell us about the job in natural language. WorkerNearMe AI will analyze
            it and find matching workers near you.
          </p>
        </div>

        <FindWorkerForm onResult={setResult} onLoading={setLoading} onError={setError} />

        {loading && (
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-gray-50 border border-gray-100">
              <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-gray-600">Analyzing with ASI:ONE and finding nearby workers...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          </div>
        )}

        {result && !loading && <div className="mt-10"><FindWorkerResultView result={result} /></div>}
      </div>
    </div>
  );
}

export default function FindPage() {
  return (
    <Suspense fallback={<div className="pt-24 pb-20 min-h-screen text-center"><div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mt-20" /></div>}>
      <FindContent />
    </Suspense>
  );
}
