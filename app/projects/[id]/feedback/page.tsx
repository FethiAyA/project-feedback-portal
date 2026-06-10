"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { use } from "react";

export default function AddFeedbackPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [content, setContent] = useState("");
  const router = useRouter();

  async function handleSubmit() {
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        content,
        projectId: id,
      }),
    });
    if (!res.ok) {
  const error = await res.json();
  alert(error.error);
  return;
}

    if (res.ok) {
      router.push(`/projects/${id}`);
    }
  }

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Add Feedback
      </h1>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border p-4 rounded"
        rows={6}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-6 py-3 rounded mt-4"
      >
        Submit Feedback
      </button>
    </main>
  );
}