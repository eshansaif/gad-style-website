import { getServerSession } from "next-auth";
import { authOptions } from "../[...nextauth]/route";
import { unstable_updateSession } from "next-auth/react";

export async function POST(req: Request) {
  try {
    const { verifiedToken } = await req.json();

    if (!verifiedToken) {
      return new Response(JSON.stringify({ error: "Missing verifiedToken" }), {
        status: 400,
      });
    }

    // 🔄 Trigger NextAuth JWT update
    await unstable_updateSession({ verifiedToken });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error("Session update error:", err);
    return new Response(JSON.stringify({ error: "Failed to update session" }), {
      status: 500,
    });
  }
}
