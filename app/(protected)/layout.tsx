import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("session_id")?.value;

  if (!sessionId) redirect("/signin");

  // Get session
  const [sessions]: any = await db.query(
    "SELECT user_id, expires_at FROM sessions WHERE id = ?",
    [sessionId]
  );

  if (sessions.length === 0) redirect("/signin");

  const session = sessions[0];

  // Expiry check
  if (new Date(session.expires_at) < new Date()) {
    redirect("/signin");
  }

  // Get roles
  const [roles]: any = await db.query(
    `SELECT r.name
     FROM roles r
     JOIN user_roles ur ON r.id = ur.role_id
     WHERE ur.user_id = ?`,
    [session.user_id]
  );

  const roleNames = roles.map((r: any) => r.name);

  return (
    <div className="flex min-h-screen">

      <main className="flex-1 p-6 bg-gray-100">
        {children}
      </main>
    </div>
  );
}