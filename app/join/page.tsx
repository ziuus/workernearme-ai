"use client";

import { useState } from "react";
import { JoinWorkerResult } from "@/types/agent";
import JoinWorkerForm from "@/components/JoinWorkerForm";
import JoinWorkerResultView from "@/components/JoinWorkerResult";

export default function JoinPage() {
  const [result, setResult] = useState<JoinWorkerResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            Join as a Worker
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Describe your skills
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Tell us what you do in natural language. WorkerNearMe AI will
            convert it into a clear worker profile ready to be discovered.
          </p>
        </div>

        <JoinWorkerForm onResult={setResult} onLoading={setLoading} onError={setError} />

        {loading && (
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-gray-50 border border-gray-100">
              <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-gray-600">Creating your worker profile with ASI:ONE...</span>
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

        {result && !loading && <div className="mt-10"><JoinWorkerResultView result={result} /></div>}
      </div>
    </div>
  );
}
