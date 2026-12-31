import { useState, useRef, useEffect, type FormEvent } from "react";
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
  X,
} from "lucide-react";
import type { User } from "@shared/liftkit";
import { Brand } from "./Brand";
import {
  logout,
  message,
  register,
  signIn,
  sendReset,
  setPassword,
} from "./api";

type Screen =
  | "login"
  | "signup"
  | "pending"
  | "help"
  | "sent"
  | "reset"
  | "changed";
export default function Access({
  onLogin,
  learning,
  notice,
  initialScreen,
  onClose,
}: {
  learning: boolean;
  onLogin: (user: User) => void;
  notice: string;
  initialScreen: "login" | "signup" | "reset";
  onClose: () => void;
}) {
  const [screen, setScreen] = useState<Screen>(initialScreen);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  const [email, setEmail] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(notice);
  const signingUp = screen === "signup";
  const pending = screen === "pending";
  const help = screen === "help";
  const reset = screen === "reset";
  async function close() {
    if (busy) return;
    if (reset) {
      setBusy(true);
      try {
        await logout();
      } catch (e) {
        setError(message(e));
        return;
      } finally {
        setBusy(false);
      }
    }
    onClose();
  }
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
      if (help) {
        await sendReset(email);
        go("sent");
      } else if (reset) {
        if (data.password !== fields.get("confirmation"))
          throw new Error("Passwords do not match.");
        await setPassword(String(data.password));
        go("changed");
      } else if (signingUp) {
        await register({ ...data, name: fields.get("name") });
        go("pending");
      } else {
        onLogin(
          await signIn({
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
    <dialog
      ref={dialog}
      className="access"
      aria-labelledby="access-title"
      onCancel={event => {
        event.preventDefault();
        void close();
      }}
    >
      <div className="access-heading">
        <Brand />
        <button aria-label="Close" disabled={busy} onClick={close}>
          <X />
        </button>
      </div>
      <section className="gate">
        <div className="auth">
          {pending || screen === "sent" || screen === "changed" ? (
            <>
              <div className="state-icon">
                {pending ? <Clock3 /> : <LockKeyhole />}
              </div>
              <h2 id="access-title">
                {screen === "changed" ? "Password updated" : "Check your email"}
              </h2>
              <p>
                {pending
                  ? "Confirm your email using the link in your inbox. Your workspace stays locked until the owner approves your account."
                  : screen === "changed"
                    ? "Sign in with your new password."
                    : "If an account exists for that email, you’ll receive a password reset link."}
              </p>
              <button className="primary" onClick={() => go("login")}>
                <ArrowLeft />
                Back to sign in
              </button>
            </>
          ) : (
            <>
              <h2 id="access-title">
                {help
                  ? "Reset your password"
                  : reset
                    ? "New password"
                    : signingUp
                      ? "Create account"
                      : "Welcome back"}
              </h2>
              <p>
                {help
                  ? "Enter your account email to receive a reset link."
                  : reset
                    ? "Choose a new password for your account."
                    : signingUp
                      ? "Request access to LiftKit."
                      : learning
                        ? "Sign in with an approved account to open LiftKit Learning."
                        : "Sign in to your LiftKit workspace."}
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
                  {!reset && (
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
                  )}
                  {!help && (
                    <div>
                      <label htmlFor="password">Password</label>
                      <span className="field">
                        <LockKeyhole />
                        <input
                          id="password"
                          name="password"
                          autoComplete={
                            signingUp || reset
                              ? "new-password"
                              : "current-password"
                          }
                          type={show ? "text" : "password"}
                          minLength={12}
                          maxLength={128}
                          required
                          placeholder={
                            signingUp || reset
                              ? "12+ characters"
                              : "Enter password"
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
                  )}
                  {reset && (
                    <label>
                      Confirm password
                      <span className="field">
                        <LockKeyhole />
                        <input
                          name="confirmation"
                          type="password"
                          autoComplete="new-password"
                          required
                          minLength={12}
                          maxLength={128}
                        />
                      </span>
                    </label>
                  )}
                  {screen === "login" && (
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
                      : help
                        ? "Send reset link"
                        : reset
                          ? "Save password"
                          : signingUp
                            ? "Request access"
                            : "Sign in"}
                    <ArrowRight />
                  </button>
                </fieldset>
              </form>
              {help || reset ? (
                <div className="switch">
                  <button
                    className="link"
                    disabled={busy}
                    onClick={() => go("login")}
                  >
                    Back to sign in
                  </button>
                </div>
              ) : (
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
              )}
            </>
          )}
        </div>
        <div className="approval">
          <ShieldCheck /> New accounts require owner approval
        </div>
      </section>
    </dialog>
  );
}
