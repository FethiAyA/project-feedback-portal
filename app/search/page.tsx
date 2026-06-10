"use client";

import { useState } from "react";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);

  async function search() {
    const res = await fetch(
      `/api/search?q=${encodeURIComponent(query)}`
    );

    const data = await res.json();

    setResults(data);
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-5xl mx-auto p-8">
        <h1 className="text-5xl font-bold mb-8 text-slate-800">
          Search Feedback
        </h1>

        <div className="flex gap-4 mb-8">
          <input
            type="text"
            placeholder="Search feedback..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 border rounded-xl p-4 shadow-sm"
          />

          <button
            onClick={search}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 rounded-xl transition"
          >
            Search
          </button>
        </div>

        {results.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-6 text-gray-500">
            No results found.
          </div>
        ) : (
          <div className="space-y-4">
            {results.map((feedback) => (
              <div
                key={feedback.id}
                className="bg-white rounded-xl shadow p-6"
              >
                <p className="text-lg">
                  {feedback.content}
                </p>

                <p className="text-sm text-gray-500 mt-3">
                  Project: {feedback.project.title}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}