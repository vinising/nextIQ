"use client";

import { useState } from "react";

export function AdminLogin({ requiresPassword }: { requiresPassword: boolean }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError("Invalid password");
        return;
      }
      window.location.reload();
    } catch {
      setError("Login failed");
    } finally {
      setLoading(false);
    }
  }

  if (!requiresPassword) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-beige/40 px-6">
      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="w-full max-w-sm rounded-2xl border border-beige-dark bg-white p-8 shadow-sm"
      >
        <h1 className="font-serif text-2xl font-semibold">
          Next<span className="text-gold">IQ</span> Admin
        </h1>
        <p className="mt-2 text-sm text-grey">Enter the admin password to edit site content.</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin password"
          className="mt-6 w-full rounded-lg border border-beige-dark px-3 py-2 text-sm"
          autoFocus
        />
        {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full rounded-full bg-gold py-2.5 text-sm font-semibold text-white hover:bg-gold-dark disabled:opacity-50"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
