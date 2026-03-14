import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    // 1️⃣ Read cookie from request headers
    const cookieHeader = req.headers.get("cookie");
    const sessionId = cookieHeader
      ?.split("; ")
      .find(row => row.startsWith("session_id="))
      ?.split("=")[1];

    // 2️⃣ Delete session from DB
    if (sessionId) {
      await db.query(
        "DELETE FROM sessions WHERE id = ?",
        [sessionId]
      );
    }

    // 3️⃣ Create response & clear cookie
    const response = NextResponse.json(
      { message: "Signed out successfully" },
      { status: 200 }
    );

    response.cookies.set("session_id", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      expires: new Date(0),
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Signout error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}