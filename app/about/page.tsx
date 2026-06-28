import SectionCard from "@/components/SectionCard";

const FUTURE_SCOPE = [
  { icon: "✓", title: "Verified worker profiles", description: "Workers create profiles with verified skills, ratings, and references." },
  { icon: "💬", title: "WhatsApp integration", description: "Send job posts and receive applications directly through WhatsApp." },
  { icon: "🌏", title: "Malayalam & Manglish support", description: "Accept job requests in local languages for wider accessibility." },
  { icon: "📍", title: "Real location-based matching", description: "Match workers by actual GPS proximity automatically." },
  { icon: "📅", title: "Worker availability tracking", description: "Check real-time worker availability and book slots." },
  { icon: "🛡️", title: "Trust & safety scoring", description: "Build community trust through work history and ratings." },
  { icon: "📊", title: "Admin verification dashboard", description: "Review and verify worker profiles through a dashboard." },
  { icon: "⭐", title: "Worker reviews", description: "Rate and review workers after job completion." },
  { icon: "🚨", title: "Emergency job alerts", description: "Broadcast urgent jobs to nearby available workers instantly." },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-medium mb-4">About</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">About WorkerNearMe AI</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">An AI-guided local worker discovery app built for the Hack-A-Agent hackathon.</p>
        </div>

        {/* Problem */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The real-world problem</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
            <p className="text-gray-700 leading-relaxed mb-4">
              Millions of local jobs worldwide are filled through informal networks, WhatsApp groups, and word of mouth. 
              A farmer with an overgrown coconut field, a homeowner with a wiring issue, or a hotel manager needing weekend 
              staff all face the same problem.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              On the other side, millions of skilled local workers don't have a digital presence. A coconut climber, 
              an electrician, or a hotel helper has no way to be discovered by people who need their services.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The result is miscommunication on both sides. Employers can't find the right workers. Workers can't 
              find the right opportunities. WorkerNearMe AI bridges this gap with AI-guided discovery.
            </p>
          </div>
        </section>

        {/* Solution */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The solution</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
            <p className="text-gray-700 leading-relaxed mb-4">
              WorkerNearMe AI is a two-sided application that helps both employers and workers navigate local work discovery.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">For Employers</p>
                <p className="text-sm text-gray-800">Describe a job &rarr; AI structures it &rarr; matched workers &rarr; safety checks &rarr; WhatsApp message</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">For Workers</p>
                <p className="text-sm text-gray-800">Describe skills &rarr; AI creates profile &rarr; categories &rarr; tips &rarr; verification checklist</p>
              </div>
            </div>
          </div>
        </section>

        {/* ASI:ONE */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How ASI:ONE powers this</h2>
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 sm:p-8">
            <p className="text-gray-700 leading-relaxed mb-3">
              WorkerNearMe AI uses ASI:ONE through the chat completions API as the reasoning layer that guides both sides of local work discovery. For employers, it turns messy job requests into structured worker requirements, safety questions, and contact messages. For workers, it turns plain self-descriptions into clear service profiles that are easier to discover and verify.
            </p>
            <p className="text-gray-700 leading-relaxed">
              When a user submits a job request or worker description, it is sent securely to the ASI:ONE API which returns structured JSON. The app then displays this in a clean, readable format. If the API is unavailable, intelligent mock fallbacks ensure the demo still works seamlessly.
            </p>
          </div>
        </section>

        {/* Why helpful */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Why this helps local communities</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
            <ul className="space-y-4">
              {[
                { title: "Two-sided guidance", desc: "Both employers and workers get structured help from the AI." },
                { title: "Brings structure to informal hiring", desc: "No more vague requests — every job gets clear requirements." },
                { title: "Improves safety", desc: "Category-specific safety checklists protect both parties." },
                { title: "Saves time", desc: "Complete hiring plans or worker profiles in seconds, not hours." },
                { title: "Works offline-ready", desc: "Demo works even without API access through intelligent mock fallbacks." },
                { title: "Accessible to everyone", desc: "Simple natural language input means anyone can use it." },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-emerald-500 mt-0.5">&#10003;</span>
                  <div>
                    <strong className="text-gray-900">{item.title}</strong>
                    <p className="text-gray-600 text-sm mt-0.5">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Current limitations */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Current demo limitations</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
            <ul className="space-y-3">
              {[
                "Worker data is a mock dataset with 12 sample workers",
                "Location matching uses approximate distance, not real GPS",
                "WhatsApp message is generated text only — no actual API integration",
                "No authentication or user accounts",
                "No database — all data is in-memory",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-amber-500 mt-0.5 shrink-0">&mdash;</span>{item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Future scope */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Future production scope</h2>
          <p className="text-gray-500 mb-8">What WorkerNearMe becomes with real infrastructure.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FUTURE_SCOPE.map((item, i) => <SectionCard key={i} {...item} />)}
          </div>
        </section>
      </div>
    </div>
  );
}
