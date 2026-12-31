import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  useLocation,
} from "react-router";
import { useEffect } from "react";
import { AuthProvider, ProtectedRoute } from "./auth";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import {
  Callback,
  Credentials,
  ForgotPassword,
  ResetPassword,
  VerifyEmail,
} from "./pages/AuthPages";
import { ActionLink, AuthLayout } from "./components/ui";

function Root() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const heading = document.querySelector("main h1");
    if (heading instanceof HTMLElement) {
      heading.tabIndex = -1;
      if (document.activeElement === document.body)
        heading.focus({ preventScroll: true });
    }
  }, [pathname]);
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}

const router = createBrowserRouter([
  {
    Component: Root,
    children: [
      { index: true, Component: Landing },
      { path: "login", element: <Credentials key="login" /> },
      { path: "signup", element: <Credentials key="signup" signup /> },
      { path: "verify-email", Component: VerifyEmail },
      { path: "forgot-password", Component: ForgotPassword },
      { path: "reset-password", Component: ResetPassword },
      { path: "auth/callback", Component: Callback },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "*",
        element: (
          <AuthLayout
            title="Page not found"
            description="This page doesn’t exist. Let’s get you back on track."
          >
            <ActionLink to="/">Back to home</ActionLink>
          </AuthLayout>
        ),
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
