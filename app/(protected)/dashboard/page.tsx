import { LogoutButton } from "@/components/LogoutButton";
import { RequestRoleForm } from "@/components/RequestRoleForm";

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">User Dashboard</h1>
        <LogoutButton />
      </div>

      <div>
        <RequestRoleForm />
      </div>
    </div>
  );
}