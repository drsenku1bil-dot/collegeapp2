"use client";
import { useEffect, useState } from "react";

export default function ApprovedRequestsPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/api/admin/approved-requests")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Approved Requests</h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Approved At</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item: any) => (
            <tr key={item.id} className="text-center border-t">
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.requested_role}</td>
              <td>{item.reviewed_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}