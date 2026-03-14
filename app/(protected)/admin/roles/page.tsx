import { db } from "@/lib/db";

export default async function RolesPage() {
  const [roles]: any = await db.query(
    "SELECT * FROM roles"
  );

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Roles</h1>

      {roles.map((r: any) => (
        <p key={r.id}>{r.name}</p>
      ))}
    </div>
  );
}