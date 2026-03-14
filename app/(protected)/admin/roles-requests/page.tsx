"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type RoleRequest = {
  id: number;
  email: string;
  roleName: string;
  status: string;
  reason?: string;
  created_at?: string;
};

export default function RoleRequestsPage() {
  const [requests, setRequests] = useState<RoleRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/admin/role-requests");
        const data = await res.json();

        if (!res.ok) {
          setError(data?.message || "Failed to load requests");
          return;
        }

        setRequests(data);
      } catch {
        setError("Failed to load requests");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  async function handleAction(id: number, action: "approve" | "decline") {
    const endpoint =
      action === "approve"
        ? "/api/admin/approve-role"
        : "/api/admin/decline-role";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId: id }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        alert(data?.message || `Failed to ${action} request`);
        return;
      }

      // remove request from UI
      setRequests((prev) => prev.filter((r) => r.id !== id));
    } catch {
      alert(`Failed to ${action} request`);
    }
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Role Requests</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600 text-sm">{error}</p>}

      {!loading && requests.length === 0 && (
        <p className="text-gray-600 text-sm">No pending requests.</p>
      )}

      {requests.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 border-b text-left">User Email</th>
                <th className="px-3 py-2 border-b text-left">Requested Role</th>
                <th className="px-3 py-2 border-b text-left">Reason</th>
                <th className="px-3 py-2 border-b text-left">View</th>
                <th className="px-3 py-2 border-b text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2 border-b">{req.email}</td>

                  <td className="px-3 py-2 border-b">
                    {req.roleName}
                  </td>

                  <td className="px-3 py-2 border-b max-w-xs">
                    {req.reason || "-"}
                  </td>

                  {/* ✅ Navigate to detailed page */}
                  <td className="px-3 py-2 border-b">
                    <Link
                      href={`/admin/roles-requests/${req.id}`}
                      className="text-blue-600 underline text-xs"
                    >
                      View
                    </Link>
                  </td>

                  {/* ✅ Approve / Decline */}
                  <td className="px-3 py-2 border-b space-x-2">
                    <button
                      onClick={() => handleAction(req.id, "approve")}
                      className="rounded bg-green-600 px-3 py-1 text-xs font-medium text-white hover:bg-green-700"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => handleAction(req.id, "decline")}
                      className="rounded bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700"
                    >
                      Decline
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}