"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { isJiitEmail, ALLOWED_EMAIL_DOMAIN } from "@/lib/supabase/domain";
import toast from "react-hot-toast";
import { Mail } from "lucide-react";

function LoginContent() {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const params = useSearchParams();
  const denied = params.get("denied") === "1";
  const supabase = createClient();

  async function sendMagicLink(e: React.FormEvent) {
    e.preventDefault();
    if (!isJiitEmail(email)) {
      toast.error(`Use your @${ALLOWED_EMAIL_DOMAIN} email address.`);
      return;
    }
    setSending(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setSending(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setSent(true);
  }

  async function signInWithGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }

  return (
    <main className="min-h-screen bg-navy-950 flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-display text-2xl font-bold text-paper">UniTrade</h1>
          <p className="text-gold-400 text-xs font-mono mt-1">For JIIT Noida</p>
        </div>

        <div className="bg-paper rounded-card shadow-card p-6">
          {denied && (
            <div className="mb-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2.5">
              Please sign in using your JIIT student email.
            </div>
          )}

          {sent ? (
            <div className="text-center py-4">
              <Mail className="h-8 w-8 text-gold-500 mx-auto mb-3" />
              <p className="font-medium text-navy-900">Check your inbox</p>
              <p className="text-sm text-navy-700/60 mt-1">
                We sent a sign-in link to <span className="font-medium">{email}</span>.
              </p>
            </div>
          ) : (
            <form onSubmit={sendMagicLink} className="space-y-3">
              <label className="text-sm font-medium text-navy-900">JIIT student email</label>
              <input
                type="email"
                required
                placeholder={`your-id@${ALLOWED_EMAIL_DOMAIN}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
              />
              <button type="submit" disabled={sending} className="btn-accent w-full">
                {sending ? "Sending link…" : "Send magic link"}
              </button>
            </form>
          )}

          <div className="flex items-center gap-3 my-5">
            <div className="h-px bg-mist flex-1" />
            <span className="text-xs text-navy-700/40">or</span>
            <div className="h-px bg-mist flex-1" />
          </div>

          <button onClick={signInWithGoogle} className="btn-ghost w-full">
            Continue with Google
          </button>
          <p className="text-xs text-navy-700/40 text-center mt-3">
            Only @{ALLOWED_EMAIL_DOMAIN} accounts can access UniTrade — we verify this
            on our server after Google confirms your identity.
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-navy-950" />}>
      <LoginContent />
    </Suspense>
  );
}
