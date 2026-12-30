import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import type { User } from "@shared/liftkit";
import { Brand } from "./Brand";
import { message, request } from "./api";

type Screen = "login" | "signup" | "pending" | "help";
export function Access({
  onLogin,
  notice,
}: {
  onLogin: (user: User) => void;
  notice: string;
}) {
  const [screen, setScreen] = useState<Screen>("login");
  const [email, setEmail] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(notice);
  const signingUp = screen === "signup";
  const pending = screen === "pending";
  function go(next: Screen) {
    setShow(false);
    setScreen(next);
    setError("");
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const data = { email, password: fields.get("password") };
    setBusy(true);
    setError("");
    try {
      if (signingUp) {
        await request("signup", { ...data, name: fields.get("name") });
        go("pending");
      } else {
        onLogin(
          await request<User>("login", {
            ...data,
            remember: fields.has("remember"),
          })
        );
      }
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="access">
      <section className="photo">
        <Brand />
        <div className="hero">
          <span className="eyebrow">ADNOC CP19</span>
          <h1>
            Lifting Plan
            <br />
            Workspace<span>.</span>
          </h1>
        </div>
      </section>
      <section className="gate">
        <div className="auth">
          {pending || screen === "help" ? (
            <>
              <div className="state-icon">
                {pending ? <Clock3 /> : <LockKeyhole />}
              </div>
              <h2>{pending ? "Awaiting approval" : "Reset your password"}</h2>
              <p>
                {pending
                  ? "New accounts stay inactive until the workspace owner approves them. If you already have an account, your existing access and password are unchanged."
                  : "Contact your workspace owner to verify your identity and request a password reset. Never share your existing password."}
              </p>
              <button className="primary" onClick={() => go("login")}>
                <ArrowLeft />
                Back to sign in
              </button>
            </>
          ) : (
            <>
              <h2>{signingUp ? "Create account" : "Welcome back"}</h2>
              <p>
                {signingUp
                  ? "Request access to the lifting plan workspace."
                  : "Sign in to your LiftKit Engineering account."}
              </p>
              <form key={screen} onSubmit={submit}>
                <fieldset disabled={busy}>
                  {signingUp && (
                    <label>
                      Full name
                      <span className="field">
                        <UserRound />
                        <input
                          name="name"
                          required
                          maxLength={100}
                          autoComplete="name"
                          placeholder="Enter your full name"
                        />
                      </span>
                    </label>
                  )}
                  <label>
                    Email address
                    <span className="field">
                      <Mail />
                      <input
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@company.com"
                      />
                    </span>
                  </label>
                  <div>
                    <label htmlFor="password">Password</label>
                    <span className="field">
                      <LockKeyhole />
                      <input
                        id="password"
                        name="password"
                        autoComplete={
                          signingUp ? "new-password" : "current-password"
                        }
                        type={show ? "text" : "password"}
                        minLength={12}
                        maxLength={128}
                        required
                        placeholder={
                          signingUp
                            ? "At least 12 characters"
                            : "Enter your password"
                        }
                      />
                      <button
                        className="reveal"
                        type="button"
                        aria-label={show ? "Hide password" : "Show password"}
                        onClick={() => setShow(!show)}
                      >
                        {show ? <EyeOff /> : <Eye />}
                      </button>
                    </span>
                  </div>
                  {!signingUp && (
                    <div className="auth-options">
                      <label>
                        <input type="checkbox" name="remember" />
                        Remember me
                      </label>
                      <button
                        type="button"
                        className="link"
                        onClick={() => go("help")}
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}
                  {error && <div role="alert">{error}</div>}
                  <button type="submit" className="primary">
                    {busy
                      ? "Please wait…"
                      : signingUp
                        ? "Request access"
                        : "Sign in"}
                    <ArrowRight />
                  </button>
                </fieldset>
              </form>
              <div className="switch">
                {signingUp
                  ? "Already have an account?"
                  : "Don’t have an account?"}{" "}
                <button
                  className="link"
                  disabled={busy}
                  onClick={() => go(signingUp ? "login" : "signup")}
                >
                  {signingUp ? "Sign in" : "Sign up"}
                </button>
              </div>
            </>
          )}
        </div>
        <div className="approval">
          <ShieldCheck /> New accounts require owner approval
        </div>
      </section>
    </main>
  );
}
