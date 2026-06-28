import Link from "next/link";
import Hero from "@/components/Hero";
import SectionCard from "@/components/SectionCard";

const PROBLEMS = [
  { icon: "🤷", title: "Unclear job requests", description: "People don't know how to describe work clearly — what skills, how many workers, or what safety checks matter." },
  { icon: "🔍", title: "Hard to find workers", description: "No easy way to discover nearby workers for small urgent jobs without going through informal networks." },
  { icon: "📋", title: "No worker profiles", description: "Local workers don't have digital profiles. Skills, availability, and rates stay hidden in word-of-mouth." },
];

const HOW_IT_WORKS = [
  { number: "01", title: "Describe what you need", description: "Type any job in plain language — or describe your skills if you're a worker." },
  { number: "02", title: "AI analyzes instantly", description: "WorkerNearMe uses ASI:ONE to understand both sides — jobs and worker profiles." },
  { number: "03", title: "Get clear next steps", description: "Employers see matched workers and safety checks. Workers get a clean profile to join." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Problem */}
      <section className="py-20 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">The real problem</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Local worker discovery is broken on both sides — employers and workers both struggle.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PROBLEMS.map((p, i) => <SectionCard key={i} icon={p.icon} title={p.title} description={p.description} />)}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">How WorkerNearMe helps</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">A two-sided AI guide that makes local worker discovery clear and structured.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-emerald-50 rounded-xl p-8 border border-emerald-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-lg font-bold">E</div>
                <h3 className="text-lg font-bold text-gray-900">For employers</h3>
              </div>
              <ul className="space-y-3">
                {["Describe the job in natural language", "AI understands and structures the request", "Get matched worker suggestions", "Safety checklist and WhatsApp message", "Clear next steps in seconds"].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-emerald-500 mt-0.5">&#10003;</span>{item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-blue-50 rounded-xl p-8 border border-blue-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-lg font-bold">W</div>
                <h3 className="text-lg font-bold text-gray-900">For workers</h3>
              </div>
              <ul className="space-y-3">
                {["Describe your skills in plain language", "AI creates a structured profile preview", "Get categorized skills and work areas", "Receive profile improvement tips", "Verification checklist to build trust"].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-blue-500 mt-0.5">&#10003;</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Three simple steps, whether you need a worker or want to join.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.number} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl font-bold mx-auto mb-6">{step.number}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ASI:ONE */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-sm font-medium mb-6">
            ASI:ONE Integration
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Powered by ASI:ONE</h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-3xl mx-auto">
            WorkerNearMe AI uses ASI:ONE through the chat completions API as the reasoning layer that
            guides both sides of local work discovery. For employers, it turns messy job requests into
            structured worker requirements, safety questions, and contact messages. For workers, it turns
            plain self-descriptions into clear service profiles.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to try it?</h2>
          <p className="text-lg text-emerald-100 mb-8 max-w-2xl mx-auto">Find nearby workers or join as one. Both take just a few seconds.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/find" className="inline-flex items-center px-8 py-3.5 rounded-xl bg-white text-emerald-700 font-semibold hover:bg-emerald-50 transition-colors">I need a worker</Link>
            <Link href="/join" className="inline-flex items-center px-8 py-3.5 rounded-xl border border-emerald-400 text-white font-semibold hover:bg-emerald-700 transition-colors">I am a worker</Link>
          </div>
        </div>
      </section>

      {/* Future scope */}
      <section className="py-20 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Future scope</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">What this becomes in production.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "✓", title: "Verified worker profiles", desc: "Workers with verified skills, ratings, and references." },
              { icon: "💬", title: "WhatsApp integration", desc: "Send job posts and receive applications through WhatsApp." },
              { icon: "🌏", title: "Malayalam & Manglish", desc: "Accept requests in local languages." },
              { icon: "📍", title: "Real location matching", desc: "Match workers by actual GPS proximity." },
              { icon: "📅", title: "Worker availability", desc: "Real-time availability booking." },
              { icon: "🛡️", title: "Trust & safety scoring", desc: "Community trust through work history and ratings." },
            ].map((item, i) => <SectionCard key={i} icon={item.icon} title={item.title} description={item.desc} />)}
          </div>
        </div>
      </section>
    </>
  );
}
