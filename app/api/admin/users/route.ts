import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const [rows]: any = await db.query(
    `SELECT u.id,
            u.name,
            u.email,
            GROUP_CONCAT(r.name ORDER BY r.name SEPARATOR ',') AS roles
     FROM users u
     JOIN user_roles ur ON u.id = ur.user_id
     JOIN roles r ON ur.role_id = r.id
     WHERE r.name IN ('student', 'teacher')
     GROUP BY u.id, u.name, u.email
     ORDER BY u.id ASC`
  );

  return NextResponse.json(rows);
}