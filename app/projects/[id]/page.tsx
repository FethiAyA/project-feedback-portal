import Link from "next/link";
import { prisma } from "../../../src/lib/prisma";
import VoteButton from "../../../src/components/VoteButton";

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      feedbacks: {
        include: {
          votes: true,
        },
      },
    },
  });

  if (!project) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold">
          Project not found
        </h1>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold">
        {project.title}
      </h1>

      <p className="mt-4 text-gray-600">
        {project.description}
      </p>

      <Link
        href={`/projects/${project.id}/feedback`}
        className="bg-blue-600 text-white px-4 py-2 rounded inline-block mt-6"
      >
        Add Feedback
      </Link>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Feedback
      </h2>

      {project.feedbacks.length === 0 ? (
        <div className="border rounded p-4 bg-gray-50">
          No feedback yet.
        </div>
      ) : (
        <div className="space-y-4">
          {project.feedbacks.map((feedback) => (
            <div
              key={feedback.id}
              className="bg-white border border-slate-200 rounded-xl shadow-sm p-5"
            >
              <div className="flex justify-between items-center">
                <p>{feedback.content}</p>

               <div className="flex items-center gap-3">
  <span className="font-bold">
    👍 {feedback.votes.length}
  </span>

  <VoteButton feedbackId={feedback.id} />
</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}