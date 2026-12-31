
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { Navigate } from "react-router-dom";
import { ToastNotification } from "./components/ui";

import {
  loginApi,
  logoutApi,
  refreshApi,
  type BackendUser,
  type TokenResponse,
} from "./api/authApi";

import { setAccessToken } from "./api/authToken";

export type SocialProvider = "Google" | "GitHub";

export type User = {
  id?: string;
  name: string;
  email: string;
  provider: "Email" | SocialProvider;
  verified: boolean;
  image?: string | null;
  roles?: BackendUser["roles"];
};

type Pending = {
  name: string;
  email: string;
  code: string;
  resendAt: number;
};

type Notice = {
  message: string;
  error: boolean;
};

function mapBackendUser(user: BackendUser): User {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    provider: user.provider === "LOCAL" ? "Email" : "Email",
    verified: true,
    image: user.image,
    roles: user.roles ?? [],
  };
}

function useAuthModel() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<User | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [social, setSocial] = useState<SocialProvider | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [loading, setLoading] = useState(true);

  const applySession = useCallback((response: TokenResponse) => {
    setAccessToken(response.accessToken);

    const nextUser = mapBackendUser(response.user);

    setUser(nextUser);
    setProfile(nextUser);

    return nextUser;
  }, []);

  const authenticate = useCallback(
    async (email: string, password: string) => {
      const response = await loginApi({ email, password });
      return applySession(response);
    },
    [applySession]
  );

  const restoreSession = useCallback(async () => {
    try {
      const response = await refreshApi();
      applySession(response);
    } catch {
      setAccessToken(null);
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, [applySession]);

  useEffect(() => {
    void restoreSession();
  }, [restoreSession]);

  const signOut = useCallback(async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      setAccessToken(null);
      setUser(null);
      setProfile(null);
      setSocial(null);
      setPending(null);
    }
  }, []);

  // Retained for compatibility with existing components.
  // This is not used for real backend login.
  const signIn = useCallback((next: User) => {
    setUser(next);
    setProfile(next);
  }, []);

  const issueCode = useCallback((name: string, email: string) => {
    setPending({
      name,
      email,
      code: "",
      resendAt: 0,
    });
  }, []);

  const notify = useCallback(
    (message: string, error = false) => {
      setNotice({ message, error });
    },
    []
  );

  return {
    user,
    profile,
    setProfile,
    pending,
    setPending,
    issueCode,
    social,
    setSocial,
    signIn,
    signOut,
    authenticate,
    applySession,
    restoreSession,
    loading,
    notice,
    setNotice,
    notify,
  };
}

const AuthContext =
  createContext<ReturnType<typeof useAuthModel> | null>(null);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const auth = useAuthModel();

  useEffect(() => {
    if (!auth.notice) return;

    const timer = window.setTimeout(
      () => auth.setNotice(null),
      5500
    );

    return () => window.clearTimeout(timer);
  }, [auth.notice, auth.setNotice]);

  return (
    <AuthContext.Provider value={auth}>
      {children}

      {auth.notice && (
        <ToastNotification
          {...auth.notice}
          onClose={() => auth.setNotice(null)}
        />
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("AuthProvider is required");
  }

  return auth;
}

export function ProtectedRoute({
  children,
}: {
  children: ReactNode;
}) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full border-4 border-blue-500 border-t-transparent size-10" />
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}

export const validEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const demoDelay = () =>
  new Promise<void>((resolve) =>
    window.setTimeout(resolve, 550)
  );
