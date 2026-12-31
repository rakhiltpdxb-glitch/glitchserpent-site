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
const portfolioTitle = document.title;
type AccessScreen = "login" | "signup" | "reset";

export default function App() {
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
    document.title = user
      ? "LiftKit Engineering | Lifting Plan Workspace"
      : portfolioTitle;
    if (user === undefined) return;
    if (user) {
      if (location.hash) history.replaceState(null, "", location.pathname);
      window.scrollTo(0, 0);
    } else {
      const target = document.getElementById(location.hash.slice(1));
      target?.scrollIntoView({ behavior: "instant" });
      return;
    }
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
        {access && (
          <Suspense fallback={null}>
            <Access
              notice={notice}
              initialScreen={access}
              onClose={() => {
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
        user={user}
        onLogout={() => {
          setUser(null);
          setNotice("");
          window.scrollTo(0, 0);
        }}
      />
    </Suspense>
  );
}
