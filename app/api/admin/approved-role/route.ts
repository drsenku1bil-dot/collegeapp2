import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const connection = await db.getConnection();
  try {
    const { requestId } = await req.json();

    await connection.beginTransaction();

    const [rows]: any = await connection.query(
      "SELECT user_id, requested_role_id FROM role_requests WHERE id = ?",
      [requestId]
    );

    if (!rows.length) {
      await connection.rollback();
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    const { user_id, requested_role_id } = rows[0];

    await connection.query(
      "UPDATE users SET role_id = ? WHERE id = ?",
      [requested_role_id, user_id]
    );

    await connection.query(
      `UPDATE role_requests 
       SET status = 'approved',
           reviewed_at = NOW(),
           reviewed_by = ?
       WHERE id = ?`,
      [1, requestId]
    );

    await connection.commit();
    return NextResponse.json({ success: true });

  } catch (err) {
    await connection.rollback();
    return NextResponse.json({ message: "Failed" }, { status: 500 });
  } finally {
    connection.release();
  }
}