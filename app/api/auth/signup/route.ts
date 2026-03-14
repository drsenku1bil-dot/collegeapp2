import { NextResponse } from "next/server";
import * as bcrypt from "bcrypt";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const { name, email, password } = await req.json();

  if (!name || !email || !password) {
    return NextResponse.json({ message: "All fields required" }, { status: 400 });
  }

  const [exists]: any = await db.query(
    "SELECT id FROM users WHERE email = ?",
    [email]
  );

  if (exists.length > 0) {
    return NextResponse.json({ message: "Email already exists" }, { status: 409 });
  }

  const hash = await bcrypt.hash(password, 12);

  const [result]: any = await db.query(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [name, email, hash]
  );

  const userId = result.insertId;

  const [roles]: any = await db.query(
    "SELECT id FROM roles WHERE name = 'student'"
  );

  await db.query(
    "INSERT INTO user_roles (user_id, role_id) VALUES (?, ?)",
    [userId, roles[0].id]
  );

  return NextResponse.json({ message: "Signup successful" }, { status: 201 });
}