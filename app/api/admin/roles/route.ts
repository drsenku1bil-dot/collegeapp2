import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const [rows]: any = await db.query(`SELECT id, name FROM roles ORDER BY id ASC`);
  return NextResponse.json(rows);
}
