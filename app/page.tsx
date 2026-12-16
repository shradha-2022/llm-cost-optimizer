import Link from "next/link";
import WorkloadForm from "@/components/workload-form";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080B16] text-white">
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold tracking-tight">
          Token<span className="text-violet-400">Wise</span>
        </h1>

        <div className="hidden md:flex gap-8 text-gray-400 text-sm">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how-it-works" className="hover:text-white">How it works</a>
        </div>

        <Link
          href="#analyze"
          className="bg-violet-600 hover:bg-violet-700 px-5 py-2.5 rounded-lg text-sm font-medium"
        >
          Analyze workload
        </Link>
      </nav>

      <section className="max-w-5xl mx-auto text-center px-6 pt-24 pb-20">
        <div className="inline-block border border-violet-500/30 bg-violet-500/10 rounded-full px-4 py-2 text-sm text-violet-300 mb-8">
          AI Cost Intelligence Platform
        </div>

        <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
          Stop overpaying
          <br />
          for <span className="text-violet-400">AI tokens.</span>
        </h2>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-7 leading-relaxed">
          Analyze your LLM workloads, discover cheaper model alternatives,
          and uncover opportunities to reduce your AI API spending.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <Link
            href="#analyze"
            className="bg-violet-600 hover:bg-violet-700 px-8 py-4 rounded-xl font-semibold"
          >
            Optimize my AI costs →
          </Link>

          <a
            href="#how-it-works"
            className="border border-gray-700 hover:bg-white/5 px-8 py-4 rounded-xl font-semibold"
          >
            How it works
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-24">
          <div className="border border-gray-800 bg-[#111625] p-6 rounded-2xl">
            <p className="text-3xl font-bold text-violet-400">6+</p>
            <p className="text-gray-400 mt-2 text-sm">AI model providers</p>
          </div>

          <div className="border border-gray-800 bg-[#111625] p-6 rounded-2xl">
            <p className="text-3xl font-bold text-violet-400">AI</p>
            <p className="text-gray-400 mt-2 text-sm">Smart workload analysis</p>
          </div>

          <div className="border border-gray-800 bg-[#111625] p-6 rounded-2xl">
            <p className="text-3xl font-bold text-violet-400">Free</p>
            <p className="text-gray-400 mt-2 text-sm">Cost optimization reports</p>
          </div>
        </div>
      </section>

      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold text-center">
          Everything you need to optimize AI spending
        </h3>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {[
            ["Model Intelligence", "Discover cost-effective model alternatives for your workloads."],
            ["Smart Cost Analysis", "Understand token costs, caching, batch pricing and routing."],
            ["Savings Reports", "See your potential monthly and annual savings in one place."]
          ].map(([title, description]) => (
            <div key={title} className="bg-[#111625] border border-gray-800 rounded-2xl p-7">
              <h4 className="font-semibold text-xl">{title}</h4>
              <p className="text-gray-400 mt-4 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="text-center py-20 border-t border-gray-800">
        <h3 className="text-3xl font-bold">Optimize in three simple steps</h3>
        <p className="text-gray-400 mt-5">
          Describe your workload. Analyze your costs. Discover your savings.
        </p>
      </section>

      <footer className="text-center text-gray-500 border-t border-gray-800 py-8 text-sm">
        © 2026 TokenWise. Built for smarter AI economics.
      </footer>
      <WorkloadForm />
    </main>
  );
}