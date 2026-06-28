import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/50 via-white to-white pointer-events-none" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Powered by ASI:ONE reasoning layer
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
          Find nearby workers
          <br />
          <span className="text-emerald-600">with an AI guide</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10">
          Describe the work you need, or join as a worker. WorkerNearMe AI
          guides both sides from confusion to clear next steps.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/find"
            className="inline-flex items-center px-8 py-3.5 rounded-xl bg-emerald-600 text-white font-semibold text-base hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200/50"
          >
            I need a worker
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="/join"
            className="inline-flex items-center px-8 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-base hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            I am a worker
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm text-gray-400 mr-1">Try:</span>
          {[
            "Find coconut cleaners near Kuttiady",
            "Join as electrician in Kozhikode",
            "Need hotel helper for weekend",
          ].map((ex) => (
            <Link
              key={ex}
              href={ex.startsWith("Join") ? `/join?q=${encodeURIComponent(ex)}` : `/find?q=${encodeURIComponent(ex)}`}
              className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 hover:bg-emerald-50/50 transition-colors"
            >
              {ex}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
