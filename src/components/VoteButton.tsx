"use client";

import { useRouter } from "next/navigation";

export default function VoteButton({
  feedbackId,
}: {
  feedbackId: number;
}) {
  const router = useRouter();

  async function vote() {
    const res = await fetch("/api/vote", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        feedbackId,
      }),
    });

    if (res.ok) {
      router.refresh();
    } else {
      alert("You already voted");
    }
  }

  return (
    <button
      onClick={vote}
      className="bg-green-600 text-white px-3 py-1 rounded"
    >
      👍 Vote
    </button>
  );
}