import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const requestedRoleId = formData.get("requestedRoleId");
    const roleName = formData.get("roleName");
    const reason = formData.get("reason");
    const file = formData.get("document") as File;

    if (!file) {
      return NextResponse.json({ message: "Document required" }, { status: 400 });
    }

    // ✅ Validate type
    const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ message: "Only PDF/JPG/PNG allowed" }, { status: 400 });
    }

    // ✅ Validate size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ message: "Max 5MB allowed" }, { status: 400 });
    }

    const userId = 1; // Replace with session user id

    let requestedRole = requestedRoleId;
    // If client passed a roleName instead of id, resolve it
    if (!requestedRole && roleName) {
      const [rows]: any = await db.query("SELECT id FROM roles WHERE name = ? LIMIT 1", [roleName]);
      if (rows && rows.length) requestedRole = rows[0].id;
    }

    if (!requestedRole) {
      return NextResponse.json({ message: "Requested role missing" }, { status: 400 });
    }

    const uniqueName = `user_${userId}_${Date.now()}_${file.name}`;
    const uploadPath = path.join(process.cwd(), "public/uploads", uniqueName);

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(uploadPath, buffer);

    const fileUrl = `/uploads/${uniqueName}`;

    await db.query(
      `INSERT INTO role_requests 
       (user_id, requested_role_id, reason, document_url) 
       VALUES (?, ?, ?, ?)`,
      [userId, requestedRole, reason, fileUrl]
    );

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Upload failed" }, { status: 500 });
  }
}