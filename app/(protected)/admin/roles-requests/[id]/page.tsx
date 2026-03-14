import { db } from "@/lib/db";
import Link from "next/link";

type Props = {
  params: { id: string };
};

export default async function RequestViewPage({ params }: Props) {
  const id = params.id;

  const [rows]: any = await db.query(
    `SELECT rr.id,
            rr.reason,
            rr.status,
            rr.document_url,
            u.email,
            r.name AS roleName,
            rr.created_at
     FROM role_requests rr
     JOIN users u ON rr.user_id = u.id
     JOIN roles r ON rr.requested_role_id = r.id
     WHERE rr.id = ?
     LIMIT 1`,
    [id]
  );

  if (!rows || rows.length === 0) {
    return (
      <div className="p-6">
        <p className="text-red-600 text-sm">Request not found.</p>
        <Link
          href="/admin/roles-requests"
          className="text-blue-600 underline"
        >
          Back
        </Link>
      </div>
    );
  }

  const req = rows[0];
  const url = req.document_url;

  const isPdf = url?.toLowerCase().endsWith(".pdf");
  const isImage =
    url?.toLowerCase().endsWith(".png") ||
    url?.toLowerCase().endsWith(".jpg") ||
    url?.toLowerCase().endsWith(".jpeg");

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-xl font-semibold mb-4">
        Role Request #{req.id}
      </h1>

      <div className="space-y-2 text-sm">
        <p><strong>User:</strong> {req.email}</p>
        <p><strong>Requested Role:</strong> {req.roleName}</p>
        <p><strong>Status:</strong> {req.status}</p>
        <p><strong>Reason:</strong> {req.reason || "-"}</p>
        <p><strong>Created:</strong> {req.created_at}</p>
      </div>

      <div className="mt-6 border rounded p-4 bg-gray-50">
        {url ? (
          isPdf ? (
            <iframe
              src={url}
              className="w-full h-[80vh] border"
            />
          ) : isImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={url}
              alt="Document"
              className="max-w-full h-auto"
            />
          ) : (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              Open document
            </a>
          )
        ) : (
          <p className="text-sm text-gray-600">
            No document attached.
          </p>
        )}
      </div>

      <div className="mt-6">
        <Link
          href="/admin/roles-requests"
          className="inline-block rounded bg-gray-200 px-3 py-1 text-sm"
        >
          Back
        </Link>
      </div>
    </div>
  );
}