import { cookies } from "next/headers";
import { v4 as uuidv4 } from "uuid";

export async function getAnonymousId() {
  const cookieStore = await cookies();

  let anonymousId = cookieStore.get("anonymousId")?.value;

  if (!anonymousId) {
    anonymousId = uuidv4();

    cookieStore.set("anonymousId", anonymousId, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });
  }

  return anonymousId;
}