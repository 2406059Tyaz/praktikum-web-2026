
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logout } from "@/actions/auth";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;

  if (!session) {
    redirect("/login");
  }

  const user = JSON.parse(session);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-4 text-2xl font-bold">
          Dashboard Praktikum
        </h1>

        <p className="mb-6 text-gray-600">
          Selamat datang, {user.name}!
        </p>

        <div className="space-y-3 rounded-lg bg-gray-50 p-4">
          <p><strong>Nama:</strong> {user.name}</p>
          <p><strong>NIM:</strong> {user.nim || "-"}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>

        <form action={logout}>
          <button
            type="submit"
            className="mt-6 w-full rounded bg-red-600 p-2 text-white hover:bg-red-700"
          >
            Logout
          </button>
        </form>
      </div>
    </div>
  );
}
