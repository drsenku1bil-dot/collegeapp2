"use client";

import { useEffect, useMemo, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  roles: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/admin/users");
        const data = await res.json();
        if (!res.ok) {
          setError(data?.message || "Failed to load users");
          return;
        }
        setUsers(data);
      } catch (e) {
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const counts = useMemo(() => {
    let students = 0;
    let teachers = 0;
    users.forEach((u) => {
      const roleList = u.roles.split(",").map((r) => r.trim().toLowerCase());
      if (roleList.includes("student")) students += 1;
      if (roleList.includes("teacher")) teachers += 1;
    });
    return { students, teachers };
  }, [users]);

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Students &amp; Teachers</h1>
        <div className="text-sm text-gray-600 space-x-3">
          <span>
            Students:{" "}
            <span className="font-semibold">{counts.students}</span>
          </span>
          <span>
            Teachers:{" "}
            <span className="font-semibold">{counts.teachers}</span>
          </span>
        </div>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {!loading && users.length === 0 && !error && (
        <p className="text-sm text-gray-600">No users found.</p>
      )}

      {users.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 border-b text-left">ID</th>
                <th className="px-3 py-2 border-b text-left">Name</th>
                <th className="px-3 py-2 border-b text-left">Email</th>
                <th className="px-3 py-2 border-b text-left">Roles</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2 border-b">{user.id}</td>
                  <td className="px-3 py-2 border-b">{user.name}</td>
                  <td className="px-3 py-2 border-b">{user.email}</td>
                  <td className="px-3 py-2 border-b">{user.roles}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}