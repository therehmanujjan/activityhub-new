import React from "react";

export default function ActivityHubAuth() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-fuchsia-600 via-rose-500 to-orange-400 flex items-center justify-center p-4">
      <section
        className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-white/60"
        role="region"
        aria-labelledby="ah-title"
      >
        <header className="text-center mb-8">
          <h1 id="ah-title" className="text-3xl font-semibold text-slate-900 tracking-tight">
            ActivityHub Pro
          </h1>
          <p className="mt-1 text-slate-600">Team Management &amp; Project Tracking</p>
        </header>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {/* Username */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              {/* user icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" className="text-slate-400">
                <path fill="currentColor" d="M12 12a5 5 0 1 0-5-5a5 5 0 0 0 5 5m0 2c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5" />
              </svg>
            </span>
            <input
              type="text"
              inputMode="text"
              autoComplete="username"
              placeholder="Username"
              className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 py-3 text-slate-800 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-4 focus:ring-rose-200 focus:border-rose-400"
              aria-label="Username"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              {/* lock icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" className="text-slate-400">
                <path fill="currentColor" d="M12 17a1.5 1.5 0 1 0-1.5-1.5A1.5 1.5 0 0 0 12 17m6-6h-1V9a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2M9 9a3 3 0 0 1 6 0v2H9Z" />
              </svg>
            </span>
            <input
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 py-3 text-slate-800 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-4 focus:ring-rose-200 focus:border-rose-400"
              aria-label="Password"
            />
          </div>

          {/* Actions */}
          <button
            type="submit"
            className="w-full rounded-xl py-3 font-semibold text-white shadow-sm bg-gradient-to-r from-rose-500 to-orange-400 hover:opacity-95 active:scale-[.99] transition"
          >
            Login
          </button>

          <button
            type="button"
            className="w-full rounded-xl py-3 font-semibold border border-rose-400 text-rose-500 bg-white hover:bg-rose-50 active:scale-[.99] transition"
          >
            Register
          </button>
        </form>

        {/* Extras */}
        <div className="mt-6 text-center">
          <a href="#" className="text-sm text-slate-600 hover:text-slate-800 underline underline-offset-4">
            Forgot password?
          </a>
        </div>
      </section>
    </main>
  );
}