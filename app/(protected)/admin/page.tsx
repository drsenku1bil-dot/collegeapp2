"use client";

import { useEffect, useState } from "react";
import { LogoutButton } from "@/components/LogoutButton";

export default function AdminPage() {
  const [view, setView] = useState<
    "dashboard" | "users" | "roles" | "role-requests" | "roles-approved"
  >("dashboard");

  const [users, setUsers] = useState<any[] | null>(null);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState<string | null>(null);

  const [roleRequests, setRoleRequests] = useState<any[] | null>(null);
  const [rrLoading, setRrLoading] = useState(false);
  const [rrError, setRrError] = useState<string | null>(null);
  const [approvedRequests, setApprovedRequests] = useState<any[] | null>(null);
  const [approvedLoading, setApprovedLoading] = useState(false);
  const [approvedError, setApprovedError] = useState<string | null>(null);

  const [roles, setRoles] = useState<any[] | null>(null);
  const [rolesLoading, setRolesLoading] = useState(false);
  const [rolesError, setRolesError] = useState<string | null>(null);

  useEffect(() => {
    // users
    if (view === "users") {
      setUsers(null);
      setUsersLoading(true);
      setUsersError(null);
      fetch("/api/admin/users")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to load users");
          return res.json();
        })
        .then((data) => setUsers(data))
        .catch((err) => setUsersError(String(err.message || err)))
        .finally(() => setUsersLoading(false));
    }

    if (view === "role-requests") {
      setRoleRequests(null);
      setRrLoading(true);
      setRrError(null);
      fetch("/api/admin/role-requests")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to load role requests");
          return res.json();
        })
        .then((data) => setRoleRequests(data))
        .catch((err) => setRrError(String(err.message || err)))
        .finally(() => setRrLoading(false));
    }
    if (view === "roles-approved") {
      setApprovedRequests(null);
      setApprovedLoading(true);
      setApprovedError(null);
      fetch("/api/admin/approved-requests")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to load approved requests");
          return res.json();
        })
        .then((data) => setApprovedRequests(data))
        .catch((err) => setApprovedError(String(err.message || err)))
        .finally(() => setApprovedLoading(false));
    }
    if (view === "roles") {
      setRoles(null);
      setRolesLoading(true);
      setRolesError(null);
      fetch("/api/admin/roles")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to load roles");
          return res.json();
        })
        .then((data) => setRoles(data))
        .catch((err) => setRolesError(String(err.message || err)))
        .finally(() => setRolesLoading(false));
    }
    // no-op for dashboard
  }, [view]);

  async function handleAction(id: number, action: "approve" | "decline") {
    const endpoint =
      action === "approve" ? "/api/admin/approve-role" : "/api/admin/decline-role";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId: id }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        alert(data?.message || `Failed to ${action} request`);
        return;
      }

      setRoleRequests((prev) => (prev ? prev.filter((r) => r.id !== id) : prev));
    } catch (e) {
      alert(`Failed to ${action} request`);
    }
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-[#16357A] text-white px-6 py-8 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-8 text-white">Sankalp College</h2>

          <nav className="space-y-3">
            <button
              onClick={() => setView("users")}
              className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                view === "users"
                  ? "bg-white text-[#16357A] font-semibold"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Users
            </button>

            <button
              onClick={() => setView("role-requests")}
              className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                view === "role-requests"
                  ? "bg-white text-[#16357A] font-semibold"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Role Requests
            </button>

            <button
              onClick={() => setView("roles-approved")}
              className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                view === "roles-approved"
                  ? "bg-white text-[#16357A] font-semibold"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Role Requests Approved
            </button>

            <button
              onClick={() => setView("roles")}
              className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                view === "roles"
                  ? "bg-white text-[#16357A] font-semibold"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Roles
            </button>
          </nav>
        </div>

        <div className="mb-2">
          <LogoutButton />
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-10">
        <div className="max-w-6xl">
          {view === "dashboard" && (
            <>
              <h1 className="text-4xl font-extrabold text-gray-800 mb-8">Dashboard Overview</h1>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="font-semibold text-gray-700">Students</h3>
                  <p className="mt-3 text-gray-600 text-lg">1,200 Enrolled</p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="font-semibold text-gray-700">Faculty</h3>
                  <p className="mt-3 text-gray-600 text-lg">85 Active Staff</p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="font-semibold text-gray-700">Courses</h3>
                  <p className="mt-3 text-gray-600 text-lg">40 Available Programs</p>
                </div>
              </div>
            </>
          )}


          {view === "users" && (
            <div>
              <h1 className="text-3xl font-bold mb-4">Users</h1>

              {usersLoading && <p className="text-gray-600">Loading users…</p>}
              {usersError && <p className="text-red-600">{usersError}</p>}

              {users && (
                <div className="overflow-x-auto rounded border">
                  <table className="min-w-full bg-white">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 text-left text-sm font-medium">ID</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Name</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Email</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Roles</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id} className="even:bg-gray-50">
                          <td className="px-4 py-3 text-sm">{u.id}</td>
                          <td className="px-4 py-3 text-sm">{u.name}</td>
                          <td className="px-4 py-3 text-sm">{u.email}</td>
                          <td className="px-4 py-3 text-sm">{u.roles}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {view === "role-requests" && (
            <div>
              <h1 className="text-3xl font-bold mb-4">Role Requests</h1>

              {rrLoading && <p className="text-gray-600">Loading requests…</p>}
              {rrError && <p className="text-red-600">{rrError}</p>}

              {roleRequests && (
                <>
                  <p className="mb-4 text-gray-700">Pending requests: <strong>{roleRequests.length}</strong></p>
                  <div className="overflow-x-auto rounded border">
                    <table className="min-w-full bg-white">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left text-sm font-medium">ID</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">User Email</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">Requested Role</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">Reason</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">Document</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">Submitted</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {roleRequests.map((r) => (
                          <tr key={r.id} className="even:bg-gray-50">
                            <td className="px-4 py-3 text-sm">{r.id}</td>
                            <td className="px-4 py-3 text-sm">{r.email}</td>
                            <td className="px-4 py-3 text-sm">{r.roleName}</td>
                            <td className="px-4 py-3 text-sm">{r.reason || "—"}</td>
                            <td className="px-4 py-3 text-sm">
  {r.document_url ? (
    (() => {
      const ext = r.document_url.split(".").pop()?.toLowerCase();

      let label = "FILE";

      if (["jpg", "jpeg", "png", "gif"].includes(ext || "")) label = "IMG";
      else if (ext === "pdf") label = "PDF";
      else if (["doc", "docx"].includes(ext || "")) label = "DOC";

      return (
        <a
          href={r.document_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-3 py-1 text-xs font-semibold text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          {label}
        </a>
      );
    })()
  ) : (
    "—"
  )}
</td>
                            <td className="px-4 py-3 text-sm">{new Date(r.created_at).toLocaleString()}</td>
                            <td className="px-4 py-3 text-sm space-x-2">
                              <button
                                onClick={() => handleAction(r.id, "approve")}
                                className="rounded bg-green-600 px-3 py-1 text-xs font-medium text-white hover:bg-green-700"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleAction(r.id, "decline")}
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
                </>
              )}
            </div>
          )}
          {view === "roles-approved" && (
            <div>
              <h1 className="text-3xl font-bold mb-4">Approved Roles</h1>

              {approvedLoading && <p className="text-gray-600">Loading requests…</p>}
              {approvedError && <p className="text-red-600">{approvedError}</p>}

              {approvedRequests && (
                <>
                  <p className="mb-4 text-gray-700">Approved requests: <strong>{approvedRequests.length}</strong></p>
                  <div className="overflow-x-auto rounded border">
                    <table className="min-w-full bg-white">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left text-sm font-medium">ID</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">User Email</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">Requested Role</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">Reason</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">Document</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">Submitted</th>
                          <th className="px-4 py-2 text-left text-sm font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {approvedRequests.map((r) => (
                          <tr key={r.id} className="even:bg-gray-50">
                            <td className="px-4 py-3 text-sm">{r.id}</td>
                            <td className="px-4 py-3 text-sm">{r.email}</td>
                            <td className="px-4 py-3 text-sm">{r.roleName}</td>
                            <td className="px-4 py-3 text-sm">{r.reason || "—"}</td>
                            <td className="px-4 py-3 text-sm">
                              {r.document_url ? (
                                r.document_url.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                                  <a href={r.document_url} target="_blank" rel="noopener noreferrer" aria-label="Open document preview in new tab">
                                    <img src={r.document_url} alt="document" className="h-16 object-contain rounded cursor-pointer" />
                                  </a>
                                ) : (
                                  <a href={r.document_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline" aria-label="Open document in new tab">Preview</a>
                                )
                              ) : (
                                "—"
                              )}
                            </td>
                            <td className="px-4 py-3 text-sm">{new Date(r.created_at).toLocaleString()}</td>
                            <td className="px-4 py-3 text-sm space-x-2">
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          )}
          {view === "roles" && (
            <div>
              <h1 className="text-3xl font-bold mb-4">Roles</h1>

              {rolesLoading && <p className="text-gray-600">Loading roles…</p>}
              {rolesError && <p className="text-red-600">{rolesError}</p>}

              {roles && (
                <div className="overflow-x-auto rounded border">
                  <table className="min-w-full bg-white">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 text-left text-sm font-medium">ID</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Name</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {roles.map((r) => (
                        <tr key={r.id} className="even:bg-gray-50">
                          <td className="px-4 py-3 text-sm">{r.id}</td>
                          <td className="px-4 py-3 text-sm">{r.name}</td>
                          <td className="px-4 py-3 text-sm">{r.description || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}