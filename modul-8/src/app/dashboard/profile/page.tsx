
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;

  if (!session) {
    redirect("/login");
  }

  const user = JSON.parse(session);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-2xl font-bold">
          Profil Mahasiswa
        </h1>

        <div className="space-y-3 rounded-lg bg-gray-50 p-4">
          <p><strong>Nama:</strong> {user.name}</p>
          <p><strong>NIM:</strong> {user.nim || "-"}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>

        <Link
          href="/dashboard"
          className="mt-6 block rounded bg-blue-600 p-2 text-center text-white hover:bg-blue-700"
        >
          Kembali ke Dashboard
        </Link>
      </div>
    </div>
  );
}
