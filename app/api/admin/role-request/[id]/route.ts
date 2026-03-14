import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id;
    const [rows]: any = await db.query(
      `SELECT rr.id, rr.reason, rr.status, rr.document_url, u.email, r.name AS roleName, rr.created_at
       FROM role_requests rr
       JOIN users u ON rr.user_id = u.id
       JOIN roles r ON rr.requested_role_id = r.id
       WHERE rr.id = ? LIMIT 1`,
      [id]
    );

    if (!rows || !rows.length) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Failed" }, { status: 500 });
  }
}
