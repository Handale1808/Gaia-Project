// src/components/auth/LoginForm.tsx

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "sign-up";

export default function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    const supabase = createClient();

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setError(error.message);
      } else {
        router.push('/start')
        router.refresh();
      }
    } else {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/login/confirm`,
        },
      });
      if (error) {
        setError(error.message);
      } 
    }

    setLoading(false);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <button
          onClick={() => setMode("login")}
          className={`text-sm px-3 py-1 rounded ${mode === "login" ? "bg-black text-white" : "bg-gray-100"}`}
        >
          Sign in
        </button>
        <button
          onClick={() => setMode("sign-up")}
          className={`text-sm px-3 py-1 rounded ${mode === "sign-up" ? "bg-black text-white" : "bg-gray-100"}`}
        >
          Sign up
        </button>
      </div>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border rounded px-3 py-2 text-sm"
      />

      {(mode === "login" || mode === "sign-up") && (
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border rounded px-3 py-2 text-sm"
        />
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
      >
        {loading ? 'Loading...' : mode === 'login' ? 'Sign in' : mode === 'sign-up' ? 'Create account' : 'Send link'}
      </button>
    </div>
  );
}
