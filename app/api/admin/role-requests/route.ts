import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query(`
      SELECT rr.id,
             rr.reason,
             rr.status,
             rr.document_url,
             u.email,
             r.name AS roleName
      FROM role_requests rr
      JOIN users u ON rr.user_id = u.id
      JOIN roles r ON rr.requested_role_id = r.id
      WHERE rr.status = 'pending'
      ORDER BY rr.created_at DESC
    `);

    return NextResponse.json(rows);

  } catch {
    return NextResponse.json({ message: "Failed" }, { status: 500 });
  }
}