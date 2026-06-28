"use client";

import { JoinWorkerResult } from "@/types/agent";

interface JoinWorkerResultProps {
  result: JoinWorkerResult;
}

function Card({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 p-6 ${className}`}>
      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">{title}</h3>
      {children}
    </div>
  );
}

export default function JoinWorkerResultView({ result }: JoinWorkerResultProps) {
  const strengthColors = {
    Basic: "bg-gray-100 text-gray-600",
    Good: "bg-emerald-50 text-emerald-700",
    Strong: "bg-emerald-100 text-emerald-800",
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-5">
      <div className="text-center mb-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-xs font-medium">
          Powered by ASI:ONE onboarding assistant
        </span>
      </div>

      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Profile Title</p>
            <h2 className="text-xl font-bold text-gray-900">{result.profileTitle}</h2>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${strengthColors[result.profileStrength]}`}>
            {result.profileStrength}
          </span>
        </div>
        <p className="text-gray-600">{result.generatedProfileBio}</p>
      </div>

      {/* Detected Skills */}
      {result.skills.length > 0 && (
        <Card title="Detected Skills">
          <div className="flex flex-wrap gap-2">
            {result.skills.map((s, i) => (
              <span key={i} className="inline-flex px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium">{s}</span>
            ))}
          </div>
        </Card>
      )}

      {/* Work Categories */}
      {result.categories.length > 0 && (
        <Card title="Work Categories">
          <div className="flex flex-wrap gap-2">
            {result.categories.map((c, i) => (
              <span key={i} className="inline-flex px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">{c}</span>
            ))}
          </div>
        </Card>
      )}

      {/* Service Area & Availability */}
      <Card title="Service Area & Availability">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Service Area</p>
            <p className="text-base font-medium text-gray-900">{result.serviceArea}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Availability</p>
            <p className="text-base font-medium text-gray-900">{result.availability}</p>
          </div>
        </div>
      </Card>

      {/* Experience & Rate */}
      <Card title="Experience & Expected Rate">
        <div className="space-y-3">
          <div>
            <p className="text-xs text-gray-400 mb-1">Experience</p>
            <p className="text-sm text-gray-700">{result.experienceSummary}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Suggested Rate</p>
            <p className="text-sm font-semibold text-gray-900">{result.expectedRateSuggestion}</p>
          </div>
        </div>
      </Card>

      {/* Profile Improvement Tips */}
      {result.improvementTips.length > 0 && (
        <Card title="Profile Improvement Tips">
          <ul className="space-y-2">
            {result.improvementTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-500 mt-0.5 shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </span>
                <span className="text-gray-700 text-sm">{tip}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Verification Checklist */}
      {result.verificationChecklist.length > 0 && (
        <Card title="Verification Checklist">
          <ul className="space-y-2">
            {result.verificationChecklist.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5 shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <span className="text-gray-700 text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Agent Reasoning */}
      {result.explanationOfReasoning && (
        <Card title="Agent Reasoning">
          <p className="text-gray-700 text-sm leading-relaxed">{result.explanationOfReasoning}</p>
        </Card>
      )}
    </div>
  );
}
