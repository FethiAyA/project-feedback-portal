import { NextResponse } from "next/server";
import { prisma } from "../../../src/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title?.trim()) {
  return NextResponse.json(
    { error: "Title is required" },
    { status: 400 }
  );
}
if (!body.title?.trim()) {
  return NextResponse.json(
    { error: "Title is required" },
    { status: 400 }
  );
}

if (!body.description?.trim()) {
  return NextResponse.json(
    { error: "Description is required" },
    { status: 400 }
  );
}

if (!body.description?.trim()) {
  return NextResponse.json(
    { error: "Description is required" },
    { status: 400 }
  );
}

    const project = await prisma.project.create({
      data: {
        title: body.title,
        description: body.description,
      },
    });

    return NextResponse.json(project);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}