import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const { requestId } = await req.json();

    const [rows]: any = await db.query(
      "SELECT document_url FROM role_requests WHERE id = ?",
      [requestId]
    );

    if (!rows.length) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    const fileUrl = rows[0].document_url;

    if (fileUrl) {
      const filePath = path.join(process.cwd(), "public", fileUrl);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await db.query(
      `UPDATE role_requests 
       SET status = 'declined',
           reviewed_at = NOW(),
           reviewed_by = ?
       WHERE id = ?`,
      [1, requestId]
    );

    return NextResponse.json({ success: true });

  } catch {
    return NextResponse.json({ message: "Failed" }, { status: 500 });
  }
}