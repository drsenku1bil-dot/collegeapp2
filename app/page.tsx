"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="h-screen flex flex-col bg-gradient-to-b from-gray-50 to-gray-100">
      <header className="w-full flex items-center justify-between py-4 px-6">
        <div className="text-lg font-bold text-gray-800">Sankalp College</div>
        <nav className="flex items-center gap-3">
          <button
                type="button"
                onClick={() => router.push("/signup")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-700 hover:shadow-xl transition"
              >
                Signup
              </button>
          <button
                type="button"
                onClick={() => router.push("/signin")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-700 hover:shadow-xl transition"
              >
                Signin
              </button>
        </nav>
      </header>

      <section className="flex-1 w-full flex items-center justify-center p-6 min-h-0">
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-full h-full bg-white/95  p-10 text-center  flex flex-col items-center justify-center">
            <h1 className="text-4xl font-extrabold mb-2">
              Welcome to <span className="text-blue-600">Edu Platform</span>
            </h1>
            <p className="text-gray-600 mb-8 max-w-2xl">
              Learn, teach, and manage your college in one simple dashboard.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-4">
              <button
                type="button"
                onClick={() => router.push("/signup")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-700 hover:shadow-xl transition"
              >
                Get started
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}