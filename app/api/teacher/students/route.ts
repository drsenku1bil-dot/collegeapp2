import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const [rows]: any = await db.query(
    `SELECT u.id, u.name, u.email
     FROM users u
     JOIN user_roles ur ON u.id = ur.user_id
     JOIN roles r ON ur.role_id = r.id
     WHERE r.name = 'student'
     ORDER BY u.id ASC`
  );

  return NextResponse.json(rows);
}

