import { useLocation } from "wouter";
import { lazy, Suspense, useEffect, useState } from "react";
import type { User } from "@shared/liftkit";
import Portfolio from "./portfolio/Portfolio";

import {
  configured,
  profile,
  message,
  RequestError,
  recovering,
  linkFailed,
} from "./liftkit/api";
const Access = lazy(() => import("./liftkit/Access"));
const Workspace = lazy(() => import("./liftkit/Workspace"));
type AccessScreen = "login" | "signup" | "reset";

export default function App() {
  const [path, navigate] = useLocation();
  const learning = path.replace(/\/$/, "") === "/learning";
  const [user, setUser] = useState<User | null>();
  const [notice, setNotice] = useState("");
  const [access, setAccess] = useState<AccessScreen | null>(null);
  useEffect(() => {
    function expired() {
      setNotice("Your session ended. Please sign in again.");
      setUser(null);
      setAccess("login");
    }
    window.addEventListener("session-ended", expired);
    if (recovering || linkFailed) {
      if (linkFailed)
        setNotice(
          "This email link expired or is invalid. Request another link."
        );
      setAccess(recovering ? "reset" : "login");
      setUser(null);
    } else if (!configured) {
      setUser(null);
    } else {
      profile()
        .then(setUser)
        .catch(error => {
          if (!(error instanceof RequestError && error.status === 401)) {
            setNotice(message(error));
            setAccess("login");
          }
          setUser(null);
        });
    }
    return () => window.removeEventListener("session-ended", expired);
  }, []);
  useEffect(() => {
    if (!user) return;
    if (location.hash)
      history.replaceState(null, "", location.pathname + location.search);
    const refresh = () => {
      void profile(user.id).catch(() => {});
    };
    const timer = setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, [user]);
  useEffect(() => {
    if (!user) return;
    document.title = learning
      ? "LiftKit Learning"
      : "LiftKit Engineering | Lifting Plan Workspace";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [user, learning]);
  const loginScreen = access ?? (learning ? "login" : null);
  const loading = (
    <div className="loading" role="status">
      Opening LiftKit…
    </div>
  );
  if (user === undefined) return loading;
  if (!user)
    return (
      <>
        <Portfolio openAccess={setAccess} />
        {loginScreen && (
          <Suspense fallback={null}>
            <Access
              learning={learning}
              notice={notice}
              initialScreen={loginScreen}
              onClose={() => {
                if (learning) navigate("/", { replace: true });
                setAccess(null);
                setNotice("");
              }}
              onLogin={account => {
                setNotice("");
                setAccess(null);
                setUser(account);
              }}
            />
          </Suspense>
        )}
      </>
    );
  return (
    <Suspense fallback={loading}>
      <Workspace
        learning={learning}
        user={user}
        onLogout={() => {
          navigate("/", { replace: true });
          setUser(null);
          setNotice("");
          window.scrollTo(0, 0);
        }}
      />
    </Suspense>
  );
}
