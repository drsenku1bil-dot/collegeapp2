"use client";

import { FormEvent, useState } from "react";
import { LogoutButton } from "@/components/LogoutButton";

export default function StudentPage() {
  const [showForm, setShowForm] = useState(false);
  const [reason, setReason] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    if (!file) {
      setError("Please upload a document.");
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("requestedRoleId", "2"); // teacher role id (adjust if needed)
      formData.append("reason", reason);
      formData.append("document", file);

      const res = await fetch("/api/user/request-role", {
        method: "POST",
        body: formData, // ❗ No headers
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setError(data?.message || "Failed to submit request");
        return;
      }

      setMessage("Your request has been submitted.");
      setReason("");
      setFile(null);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Student Dashboard</h1>
          <p className="text-sm text-gray-600">
            View your information and request to become a teacher.
          </p>
        </div>
        <LogoutButton />
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Overview</h2>

        <button
          onClick={() => setShowForm(true)}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Request teacher role
        </button>
      </div>

      {showForm && (
        <section className="mt-4 p-4 border rounded-lg bg-gray-50">
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
            <h2 className="text-lg font-semibold">
              Request to change role to teacher
            </h2>

            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              className="w-full rounded-md border px-3 py-2 text-sm"
              rows={3}
              placeholder="Write a short reason..."
            />

            {/* ✅ File Upload Button */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Upload Proof (PDF / JPG / PNG)
              </label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                  setFile(e.target.files ? e.target.files[0] : null)
                }
                className="block w-full text-sm"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send request"}
            </button>

            {message && <p className="text-sm text-green-600">{message}</p>}
            {error && <p className="text-sm text-red-600">{error}</p>}
          </form>
        </section>
      )}
    </div>
  );
}