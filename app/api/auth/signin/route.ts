import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    // 1️⃣ Read request body
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

    // 2️⃣ Get user from users table
    let [users]: any = await db.query(
      "SELECT id, password_hash FROM users WHERE email = ?",
      [email]
    );

    // Special handling for default admin account
    if (email === "admin@yourapp.com") {
      const adminPasswordHash = await bcrypt.hash("admin123", 12);

      if (users.length === 0) {
        // Create admin user if it doesn't exist
        const [insertResult]: any = await db.query(
          "INSERT INTO users (name, email, password_hash, is_email_verified) VALUES (?, ?, ?, ?)",
          ["Admin", email, adminPasswordHash, true]
        );

        const adminUserId = insertResult.insertId;

        const [adminRoles]: any = await db.query(
          "SELECT id FROM roles WHERE name = 'admin'"
        );

        if (adminRoles.length > 0) {
          await db.query(
            "INSERT INTO user_roles (user_id, role_id) VALUES (?, ?)",
            [adminUserId, adminRoles[0].id]
          );
        }
      } else {
        // Ensure password and verification for existing admin user
        await db.query(
          "UPDATE users SET password_hash = ?, is_email_verified = ? WHERE email = ?",
          [adminPasswordHash, true, email]
        );
      }

      // Reload user after potential create/update
      [users] = await db.query(
        "SELECT id, password_hash FROM users WHERE email = ?",
        [email]
      );
    }

    if (users.length === 0) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const user = users[0];

    // 3️⃣ Compare password
    const isValidPassword = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!isValidPassword) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // 4️⃣ Fetch user roles
    const [roles]: any = await db.query(
      `SELECT r.name
       FROM roles r
       JOIN user_roles ur ON r.id = ur.role_id
       WHERE ur.user_id = ?`,
      [user.id]
    );

    const roleNames = roles.map((r: any) => r.name);

    // 5️⃣ Create session
    const sessionId = uuidv4();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await db.query(
      `INSERT INTO sessions (id, user_id, expires_at)
       VALUES (?, ?, ?)`,
      [sessionId, user.id, expiresAt]
    );

    // 6️⃣ Create response & set cookie
    const response = NextResponse.json(
      {
        message: "Signin successful",
        roles: roleNames,
      },
      { status: 200 }
    );

    response.cookies.set("session_id", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      expires: expiresAt,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Signin error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}