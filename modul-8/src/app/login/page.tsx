
import Link from "next/link";
import { login } from "@/actions/auth";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold">
          Login
        </h1>

        <form action={login} className="space-y-4">
          <div>
            <label className="mb-1 block">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full rounded border p-2"
              placeholder="Masukkan email"
            />
          </div>

          <div>
            <label className="mb-1 block">Password</label>
            <input
              type="password"
              name="password"
              required
              className="w-full rounded border p-2"
              placeholder="Masukkan password"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded bg-blue-600 p-2 text-white hover:bg-blue-700"
          >
            Masuk
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Belum punya akun?{" "}
          <Link href="/register" className="text-blue-600">
            Daftar di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
