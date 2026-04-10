export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800">
        <div className="text-2xl font-black">
          Interview<span className="text-purple-500">AI</span>
        </div>
        <div className="flex gap-3">
          <button className="text-gray-400 px-5 py-2 hover:text-white transition text-sm">
            Login
          </button>
          <button className="bg-purple-600 px-5 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition">
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-24">
        <div className="inline-block bg-purple-900/30 border border-purple-700/40 text-purple-400 text-xs font-mono tracking-widest px-4 py-2 rounded-full mb-8 uppercase">
          ✦ Engineering + MBA — AI Interview Coach
        </div>

        <h1 className="text-6xl font-black leading-none mb-6 max-w-3xl">
          Ace Your Next
          <span className="text-purple-500"> Interview</span><br />
          with AI Coaching
        </h1>

        <p className="text-gray-400 text-lg max-w-xl mb-10 leading-relaxed">
          Practice, mock interview, get AI feedback —
          from DSA to MBA Case Studies, all in one place.
        </p>

        <div className="flex gap-4 flex-wrap justify-center mb-16">
          <button className="bg-purple-600 px-8 py-4 rounded-xl text-lg font-bold hover:bg-purple-700 transition shadow-lg shadow-purple-900/40">
            Start for Free →
          </button>
          <button className="border border-gray-700 px-8 py-4 rounded-xl text-lg hover:border-purple-500 hover:text-purple-400 transition">
            Watch Demo
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-px bg-gray-800 border border-gray-800 rounded-xl overflow-hidden max-w-2xl w-full">
          <div className="bg-[#0a0a0f] px-6 py-5 text-center">
            <div className="text-3xl font-black text-purple-500">12+</div>
            <div className="text-gray-500 text-xs mt-1">Practice Tracks</div>
          </div>
          <div className="bg-[#0a0a0f] px-6 py-5 text-center">
            <div className="text-3xl font-black text-purple-500">500+</div>
            <div className="text-gray-500 text-xs mt-1">Questions</div>
          </div>
          <div className="bg-[#0a0a0f] px-6 py-5 text-center">
            <div className="text-3xl font-black text-purple-500">AI</div>
            <div className="text-gray-500 text-xs mt-1">Powered Feedback</div>
          </div>
          <div className="bg-[#0a0a0f] px-6 py-5 text-center">
            <div className="text-3xl font-black text-purple-500">Free</div>
            <div className="text-gray-500 text-xs mt-1">To Get Started</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-8 pb-24 max-w-5xl mx-auto">
        <h2 className="text-3xl font-black text-center mb-12">
          Everything You Need to Crack Interviews
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {[
            { icon: "⚡", title: "DSA + Coding", desc: "Arrays, Trees, DP — with a live code editor. Real-time execution and test cases.", tag: "Engineering" },
            { icon: "📊", title: "MBA Case Study", desc: "BCG/McKinsey style cases. Framework detection and structured thinking evaluation.", tag: "MBA" },
            { icon: "💬", title: "HR + Behavioural", desc: "STAR method, communication score, vocabulary analysis — build real confidence.", tag: "Both" },
            { icon: "🎯", title: "Mock Interview", desc: "Real interview feel — timer, anti-cheat, focus detection. Start and finish it.", tag: "Both" },
            { icon: "📄", title: "Resume ATS", desc: "Upload your resume, get ATS score, find missing keywords, and improve it.", tag: "Both" },
            { icon: "📈", title: "Progress Dashboard", desc: "Track weak areas, get AI roadmap, visualize your improvement over time.", tag: "Both" },
          ].map((f, i) => (
            <div key={i} className="bg-[#111118] border border-gray-800 rounded-xl p-6 hover:border-purple-700/50 transition">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-3">{f.desc}</p>
              <span className="text-xs font-mono bg-purple-900/30 text-purple-400 px-2 py-1 rounded">
                {f.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-800 py-20 text-center px-4">
        <h2 className="text-4xl font-black mb-4">Start Preparing Today</h2>
        <p className="text-gray-400 mb-8">Free plan available — no credit card required</p>
        <button className="bg-purple-600 px-10 py-4 rounded-xl text-lg font-bold hover:bg-purple-700 transition shadow-lg shadow-purple-900/40">
          Create Free Account →
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-center text-gray-600 text-sm font-mono">
        InterviewAI © 2025 — Engineering + MBA Interview Coach
      </footer>

    </main>
  )
}