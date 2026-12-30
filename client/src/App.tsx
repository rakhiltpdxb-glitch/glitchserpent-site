import { lazy, Suspense, useEffect, useState } from "react";
import type { User } from "@shared/liftkit";
import { Access } from "./liftkit/Access";
import {
  profile,
  message,
  RequestError,
  recovering,
  linkFailed,
} from "./liftkit/api";
const Workspace = lazy(() => import("./liftkit/Workspace"));

export default function App() {
  const [user, setUser] = useState<User | null>();
  const [notice, setNotice] = useState("");
  const [resetLink, setResetLink] = useState(recovering);
  useEffect(() => {
    function expired() {
      setNotice("Your session ended. Please sign in again.");
      setUser(null);
    }
    window.addEventListener("session-ended", expired);
    if (recovering || linkFailed) {
      if (linkFailed)
        setNotice(
          "This email link expired or is invalid. Request another link."
        );
      setUser(null);
    } else
      profile()
        .then(setUser)
        .catch(error => {
          if (!(error instanceof RequestError && error.status === 401))
            setNotice(message(error));
          setUser(null);
        });
    return () => window.removeEventListener("session-ended", expired);
  }, []);
  useEffect(() => {
    if (!user) return;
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
      <Access
        notice={notice}
        resetLink={resetLink}
        onLogin={account => {
          setResetLink(false);
          setUser(account);
        }}
      />
    );
  return (
    <Suspense fallback={loading}>
      <Workspace
        user={user}
        onLogout={() => {
          setUser(null);
          setNotice("");
        }}
      />
    </Suspense>
  );
}
