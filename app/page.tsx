import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100">
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-6xl font-extrabold text-slate-800 mb-6">
            Project Feedback Portal
          </h1>

          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Create projects, collect feedback, vote on ideas and discover
            the most valuable suggestions.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/projects/new"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all duration-300"
            >
              Create Project
            </Link>

            <Link
              href="/projects"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all duration-300"
            >
              View Projects
            </Link>

            <Link
              href="/search"
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all duration-300"
            >
              Search Feedback
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-4xl mb-4">📁</div>

            <h2 className="text-2xl font-bold mb-3">
              Manage Projects
            </h2>

            <p className="text-slate-600">
              Create and organize projects with a clean and intuitive interface.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-4xl mb-4">💬</div>

            <h2 className="text-2xl font-bold mb-3">
              Collect Feedback
            </h2>

            <p className="text-slate-600">
              Allow users to submit ideas, comments and suggestions.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-4xl mb-4">👍</div>

            <h2 className="text-2xl font-bold mb-3">
              Vote & Prioritize
            </h2>

            <p className="text-slate-600">
              Highlight the most valuable feedback using the voting system.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}