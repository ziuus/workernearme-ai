import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white text-sm font-bold group-hover:bg-emerald-700 transition-colors">
            WN
          </div>
          <span className="font-semibold text-gray-900 text-lg">
            WorkerNearMe
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            Home
          </Link>
          <Link href="/find" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            Find Worker
          </Link>
          <Link href="/join" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            Join as Worker
          </Link>
          <Link href="/about" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            About
          </Link>
          <Link
            href="/find"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
          >
            Find Workers
          </Link>
        </div>
      </div>
    </nav>
  );
}
