"use client";

import { useEffect, useState } from "react";
import { LogoutButton } from "@/components/LogoutButton";

type Student = {
  id: number;
  name: string | null;
  email: string;
};

export default function TeacherPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/teacher/students");
        const data = await res.json();
        if (!res.ok) {
          setError(data?.message || "Failed to load students");
          return;
        }
        setStudents(data);
      } catch {
        setError("Failed to load students");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
          <p className="text-sm text-gray-600">
            View your students and their basic information.
          </p>
        </div>
        <LogoutButton />
      </div>

      {loading && <p>Loading students...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {!loading && students.length === 0 && !error && (
        <p className="text-sm text-gray-600">No students found.</p>
      )}

      {students.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 border-b text-left">ID</th>
                <th className="px-3 py-2 border-b text-left">Name</th>
                <th className="px-3 py-2 border-b text-left">Email</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2 border-b">{s.id}</td>
                  <td className="px-3 py-2 border-b">{s.name || "-"}</td>
                  <td className="px-3 py-2 border-b">{s.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

