import React, { useState } from "react";
import { supabase } from "../lib/supabase";

type AuthMode = "Login" | "Register";

export default function AuthPage({ onDone, notify }: { onDone: () => void; notify: (message: string) => void }) {
  const [mode, setMode] = useState<AuthMode>("Login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    try {
      if (mode === "Login") {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        onDone();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: fullName.trim() } },
        });
        if (error) throw error;
        if (data.session) onDone();
        else notify("Check your email to confirm your account.");
      }
    } catch (error: any) {
      notify(error.message || "Authentication failed.");
    } finally {
      setBusy(false);
    }
  };

  const resetPassword = async () => {
    if (!supabase || !email.trim()) {
      notify("Enter your email address first.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/`,
    });
    setBusy(false);
    notify(error ? error.message : "Password reset email sent.");
  };

  const googleSignIn = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    if (error) notify(error.message);
  };

  const githubSignIn = async () => {
    if (!supabase) {
      notify("Supabase configuration is missing.");
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: { redirectTo: window.location.origin },
    });
    if (error) notify(error.message);
  };

  return (
    <div className="auth-shell">
      <div className="auth-left"><div className="brand"><b>ONLY SINGLE</b></div></div>
      <div className="auth-right">
        <form className="auth-form" onSubmit={submit}>
          <span className="eyebrow">WELCOME TO ONLY SINGLE</span>
          <h1>{mode === "Login" ? "Welcome back" : "Create your account"}</h1>
          {mode === "Register" && (
            <label>Full name<input value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Your full name" required minLength={2} /></label>
          )}
          <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
          <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required minLength={8} /></label>
          <button className="primary wide" type="submit" disabled={busy}>{busy ? "Please wait..." : mode === "Login" ? "Sign in" : "Create account"}</button>
          {mode === "Login" && <button type="button" className="text-link right-link" onClick={resetPassword}>Forgot password?</button>}
          <div className="auth-divider"><span />or continue with<span /></div>
          <button type="button" className="google-btn" onClick={googleSignIn}><b>G</b> Continue with Google</button>
          <button type="button" className="google-btn" onClick={githubSignIn}><b>GH</b> Continue with GitHub</button>
          <p className="auth-switch">{mode === "Login" ? "Don't have an account?" : "Already have an account?"} <button type="button" onClick={() => setMode(mode === "Login" ? "Register" : "Login")}>{mode === "Login" ? "Sign up" : "Sign in"}</button></p>
        </form>
      </div>
    </div>
  );
}
