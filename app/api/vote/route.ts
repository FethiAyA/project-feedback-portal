import { NextResponse } from "next/server";
import { prisma } from "../../../src/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const user = await prisma.user.upsert({
      where: {
        anonymousId: "demo-user",
      },
      update: {},
      create: {
        anonymousId: "demo-user",
      },
    });

    const existingVote = await prisma.vote.findFirst({
      where: {
        userId: user.id,
        feedbackId: Number(body.feedbackId),
      },
    });

    if (existingVote) {
      return NextResponse.json(
        { error: "Already voted" },
        { status: 400 }
      );
    }

    const vote = await prisma.vote.create({
      data: {
        userId: user.id,
        feedbackId: Number(body.feedbackId),
      },
    });

    return NextResponse.json(vote);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to vote" },
      { status: 500 }
    );
  }
}