import { NextResponse } from "next/server";
import * as bcrypt from "bcrypt";
import { db } from "@/lib/db";

export async function POST() {
  try {
    const adminPassword = await bcrypt.hash("admin123", 12);

    await db.query(
      "UPDATE users SET password_hash = ?, is_email_verified = ? WHERE email = ?",
      [adminPassword, true, "admin@yourapp.com"]
    );

    return NextResponse.json(
      { message: "Admin password updated" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Seed admin error:", error);
    return NextResponse.json(
      { message: "Failed to update admin password" },
      { status: 500 }
    );
  }
}

