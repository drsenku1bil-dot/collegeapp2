"use client";

import { FormEvent, useState } from "react";

export function RequestRoleForm() {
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

    try {
      const form = new FormData();
      // If you know the role id, set requestedRoleId. Otherwise pass roleName.
      form.append("roleName", "teacher");
      form.append("reason", reason);
      if (file) form.append("document", file);

      const res = await fetch("/api/user/request-role", {
        method: "POST",
        body: form,
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setError(data?.message || "Failed to submit request");
        return;
      }

      setMessage("Your request has been submitted.");
      setReason("");
      setFile(null);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
      <h2 className="text-lg font-semibold">Request to change role to teacher</h2>
      <p className="text-sm text-gray-600">Explain why you want to become a teacher.</p>
      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        required
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        rows={3}
        placeholder="Write a short reason..."
      />

      <label className="block text-sm text-gray-700">Attach proof document (PDF, JPG, PNG, max 5MB)</label>
      <input
        type="file"
        accept="application/pdf,image/png,image/jpeg"
        onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
        className="mt-1"
      />

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Sending..." : "Send request"}
      </button>

      {message && <p className="text-sm text-green-600">{message}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </form>
  );
}

