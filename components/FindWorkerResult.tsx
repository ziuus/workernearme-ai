"use client";

import { WorkerMatch } from "@/types/worker";
import { FindWorkerResult } from "@/types/agent";

interface FindWorkerResultProps {
  result: FindWorkerResult;
}

function Card({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 p-6 ${className}`}>
      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">{title}</h3>
      {children}
    </div>
  );
}

function Badge({ label, variant = "default" }: { label: string; variant?: "default" | "urgent" | "success" }) {
  const colors = {
    default: "bg-gray-100 text-gray-700",
    urgent: "bg-red-50 text-red-700",
    success: "bg-emerald-50 text-emerald-700",
  };
  return <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${colors[variant]}`}>{label}</span>;
}

function WorkerCard({ worker }: { worker: WorkerMatch }) {
  return (
    <div className="bg-gray-50 rounded-lg border border-gray-100 p-4">
      <div className="flex items-start justify-between mb-2">
        <div>
          <span className="font-semibold text-gray-900">{worker.name}</span>
          <span className="text-xs text-gray-400 ml-2">{worker.category}</span>
        </div>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
          worker.verificationStatus === "Demo Verified"
            ? "bg-emerald-50 text-emerald-700"
            : "bg-amber-50 text-amber-700"
        }`}>
          {worker.verificationStatus}
        </span>
      </div>
      <div className="text-sm text-gray-600 space-y-1 mb-2">
        <p>{worker.location} &middot; {worker.distanceKm} km (demo)</p>
        <p>{worker.availability} &middot; {worker.expectedRate}</p>
        <p className="text-amber-500">{'★'.repeat(Math.round(worker.rating))} {worker.rating}</p>
      </div>
      <div className="flex flex-wrap gap-1 mb-2">
        {worker.skills.map((s, i) => (
          <span key={i} className="text-xs px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-600">{s}</span>
        ))}
      </div>
      <p className="text-xs text-gray-400 mb-2">Contact: {worker.phoneMasked}</p>
      <div className="bg-white rounded px-3 py-2 text-xs text-emerald-700 border border-emerald-100">
        Match: {worker.matchReason}
      </div>
    </div>
  );
}

export default function FindWorkerResultView({ result }: FindWorkerResultProps) {
  const urgencyVariant = result.urgency === "High" ? "urgent" : result.urgency === "Low" ? "success" : "default";

  return (
    <div className="w-full max-w-3xl mx-auto space-y-5">
      <div className="text-center mb-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-xs font-medium">
          Powered by ASI:ONE reasoning layer
        </span>
      </div>

      {/* 1. AI Job Understanding */}
      <Card title="AI Job Understanding">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Job Title</p>
            <p className="text-base font-semibold text-gray-900">{result.jobTitle}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Category</p>
            <p className="text-base font-medium text-gray-900">{result.category}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Urgency</p>
            <Badge label={result.urgency} variant={urgencyVariant} />
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Location</p>
            <p className="text-base font-medium text-gray-900">{result.location || "Not specified"}</p>
          </div>
        </div>
        {result.skillsRequired.length > 0 && (
          <div className="mt-4">
            <p className="text-xs text-gray-400 mb-2">Skills Required</p>
            <div className="flex flex-wrap gap-2">
              {result.skillsRequired.map((s, i) => (
                <span key={i} className="inline-flex px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium">{s}</span>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* 2. Recommended Nearby Workers */}
      <Card title="Demo Worker Matches">
        <p className="text-xs text-gray-400 mb-4">Profiles and distances are illustrative, not live worker availability or location tracking.</p>
        {result.matchedWorkers.length > 0 ? (
          <div className="space-y-3">
            {result.matchedWorkers.map((w) => (
              <WorkerCard key={w.id} worker={w} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-600">No matching demo profiles. Try a more specific trade or skill.</p>
        )}
      </Card>

      {/* 3. Questions to Ask */}
      {result.followUpQuestions.length > 0 && (
        <Card title="Questions to Ask">
          <ul className="space-y-2">
            {result.followUpQuestions.map((q, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-500 mt-0.5 shrink-0">?</span>
                <span className="text-gray-700 text-sm">{q}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* 4. Safety & Payment Checklist */}
      {result.safetyChecklist.length > 0 && (
        <Card title="Safety & Payment Checklist">
          <ul className="space-y-2">
            {result.safetyChecklist.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5 shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <span className="text-gray-700 text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* 5. WhatsApp Contact Message */}
      {result.generatedWhatsAppMessage && (
        <Card title="WhatsApp Contact Message" className="bg-gray-50 border-gray-100">
          <div className="bg-white rounded-lg border border-gray-200 p-4 font-mono text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
            {result.generatedWhatsAppMessage}
          </div>
          <p className="text-xs text-gray-400 mt-3">Share this message in your local worker groups or contacts.</p>
        </Card>
      )}

      {/* 6. Agent Reasoning */}
      {result.explanationOfReasoning && (
        <Card title="Agent Reasoning">
          <p className="text-gray-700 text-sm leading-relaxed">{result.explanationOfReasoning}</p>
        </Card>
      )}
    </div>
  );
}
