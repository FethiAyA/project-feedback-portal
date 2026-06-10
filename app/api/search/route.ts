import { NextResponse } from "next/server";
import { prisma } from "../../../src/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const keyword = searchParams.get("q") || "";

  const feedbacks = await prisma.feedback.findMany({
    where: {
      content: {
        contains: keyword,
        mode: "insensitive",
      },
    },
    include: {
      project: true,
    },
  });

  return NextResponse.json(feedbacks);
}