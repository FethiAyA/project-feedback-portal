import { NextResponse } from "next/server";
import { prisma } from "../../../src/lib/prisma";
import { getAnonymousId } from "../../../src/lib/user";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.content?.trim()) {
  return NextResponse.json(
    { error: "Feedback content is required" },
    { status: 400 }
  );
}

if (!body.projectId) {
  return NextResponse.json(
    { error: "Project ID is required" },
    { status: 400 }
  );
}

    const anonymousId = await getAnonymousId();

    const feedback = await prisma.feedback.create({
      data: {
        content: body.content,

        project: {
          connect: {
            id: Number(body.projectId),
          },
        },

        user: {
          connectOrCreate: {
            where: {
              anonymousId,
            },
            create: {
              anonymousId,
            },
          },
        },
      },
    });

    return NextResponse.json(feedback);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create feedback" },
      { status: 500 }
    );
  }
}