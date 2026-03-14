import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const cookieHeader = req.headers.get("cookie");
    const sessionId = cookieHeader
      ?.split("; ")
      .find((row) => row.startsWith("session_id="))
      ?.split("=")[1];

    if (!sessionId) {
      return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
    }

    const [sessions]: any = await db.query(
      "SELECT user_id FROM sessions WHERE id = ? AND expires_at > NOW()",
      [sessionId]
    );

    if (sessions.length === 0) {
      return NextResponse.json({ message: "Invalid session" }, { status: 401 });
    }

    const adminId = sessions[0].user_id;

    // 🔥 Check admin role
    const [roles]: any = await db.query(
      `SELECT r.name
       FROM user_roles ur
       JOIN roles r ON ur.role_id = r.id
       WHERE ur.user_id = ?`,
      [adminId]
    );

    if (roles[0]?.name !== "admin") {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    // 🔥 Fetch approved requests
    const [rows]: any = await db.query(`
      SELECT 
        rr.id,
        u.name,
        u.email,
        r.name AS requested_role,
        rr.status,
        rr.reviewed_at
      FROM role_requests rr
      JOIN users u ON rr.user_id = u.id
      JOIN roles r ON rr.requested_role_id = r.id
      WHERE rr.status = 'approved'
      ORDER BY rr.reviewed_at DESC
    `);

    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ message: "Error" }, { status: 500 });
  }
}