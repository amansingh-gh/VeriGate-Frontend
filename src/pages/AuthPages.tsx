import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  KeyRound,
  MailCheck,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth, validEmail, type SocialProvider } from "../auth";
import {
  ActionLink,
  AuthLayout,
  Button,
  Checkbox,
  Divider,
  GitHubButton,
  GoogleButton,
  Input,
  LoadingSpinner,
  OTPInput,
  PasswordInput,
  PasswordStrengthIndicator,
  strength,
  textLink,
} from "../components/ui";
import { loginApi, registerApi } from "../api/authApi";

const strongEnough = (password: string) =>
  password.length >= 8 && strength(password) >= 3;
const passwordError =
  "Use at least 8 characters and a stronger mix of letters, numbers or symbols.";
const emailError = "Enter a valid email address.";
type Errors = Record<string, string>;

export function Credentials({ signup = false }: { signup?: boolean }) {
  const auth = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [checked, setChecked] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:8081/oauth2/authorization/google";
  };

    const handleGithubLogin = () => {
    window.location.href = "http://localhost:8081/oauth2/authorization/github";
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy) return;

    const address = email.trim().toLowerCase();
    const next: Errors = {};

    if (!validEmail(address)) {
      next.email = emailError;
    }

    if (signup) {
      if (name.trim().length < 2) {
        next.name = "Enter your full name.";
      }

      if (!strongEnough(password)) {
        next.password = passwordError;
      }

      if (!confirm || confirm !== password) {
        next.confirm = "Passwords must match.";
      }

      if (!checked) {
        next.checked = "Accept the terms to continue.";
      }
    } else if (password.length < 8) {
      next.password = "Enter a valid password.";
    }

    setErrors(next);

    if (Object.keys(next).length > 0) {
      auth.notify("Check the highlighted fields and try again.", true);
      return;
    }

    setBusy(true);

    try {
      if (signup) {
        await registerApi({
          name: name.trim(),
          email: address,
          password: password,
        });

        auth.notify(
          "Your account has been created successfully. Please sign in.",
        );

        void navigate("/login", { replace: true });
      } else {
        const loggedInUser = await auth.authenticate(address, password);

        auth.notify(`Welcome back, ${loggedInUser.name}!`);

        void navigate("/dashboard", { replace: true });
      }
    } catch (error: unknown) {
      console.error("Authentication error:", error);

      const err = error as {
        response?: {
          data?: {
            message?: string;
            error?: string;
          };
        };
        message?: string;
      };

      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Authentication failed. Please try again.";

      auth.notify(message, true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      title={signup ? "Create your account" : "Welcome back"}
      description={
        signup
          ? "Get started with your VeriGate account."
          : "Sign in to your VeriGate account."
      }
    >
      <form noValidate onSubmit={submit} className="space-y-3">
        {signup && (
          <Input
            name="name"
            label="Full name"
            autoComplete="name"
            placeholder="Alex Morgan"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
          />
        )}

        <Input
          name="email"
          type="email"
          label="Email address"
          autoComplete="email"
          placeholder="you@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />

        <PasswordInput
          name="password"
          label="Password"
          autoComplete={signup ? "new-password" : "current-password"}
          placeholder={signup ? "Choose a password" : "Enter your password"}
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          aria-describedby={signup ? "password-guide" : undefined}
        />

        {signup ? (
          <>
            <PasswordStrengthIndicator password={password} />

            <PasswordInput
              name="confirm"
              label="Confirm password"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              error={errors.confirm}
            />

            <div>
              <Checkbox
                checked={checked}
                required
                onChange={(e) => setChecked(e.target.checked)}
                error={errors.checked}
              >
                I agree to the terms and conditions.
              </Checkbox>
            </div>
          </>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-x-3">
            <Checkbox
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
            >
              Remember me
            </Checkbox>

            <Link to="/forgot-password" className={`text-sm ${textLink}`}>
              Forgot password?
            </Link>
          </div>
        )}

        <Button type="submit" busy={busy} className="w-full">
          {busy
            ? signup
              ? "Creating account…"
              : "Signing in…"
            : signup
              ? "Create Account"
              : "Sign In"}

          {!busy && <ArrowRight size={16} />}
        </Button>
      </form>

      <div className="mt-5 space-y-3">
        <Divider />

        <GoogleButton onClick={handleGoogleLogin} disabled={busy} />

        <GitHubButton onClick={() => handleGithubLogin("GitHub")} disabled={busy} />

        <p className="text-center text-sm text-slate">
          Google and GitHub sign-in are not connected yet.
        </p>
      </div>

      <p className="mt-2 flex flex-wrap items-center justify-center gap-x-1.5 text-sm text-slate">
        {signup ? "Already have an account?" : "New to VeriGate?"}

        <Link to={signup ? "/login" : "/signup"} className={textLink}>
          {signup ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </AuthLayout>
  );
}

export function VerifyEmail() {
  const navigate = useNavigate();

  return (
    <AuthLayout
      title="Email verification unavailable"
      icon={<MailCheck />}
      description="Email verification is not currently configured in the backend. Please sign in or contact support."
    >
      <Button className="w-full" onClick={() => navigate("/login")}>
        Back to Login
      </Button>
    </AuthLayout>
  );
}

function BackToLogin() {
  return (
    <Link to="/login" className={`justify-center text-sm ${textLink}`}>
      <ArrowLeft size={16} /> Back to Login
    </Link>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { notify } = useAuth();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    if (!validEmail(email.trim())) {
      setError(emailError);
      notify(emailError, true);
      return;
    }
    setError("");
    setBusy(true);
    await demoDelay();
    setSent(true);
    setBusy(false);
    notify("Your demo reset link is ready.");
  }
  return (
    <AuthLayout
      title={sent ? "Your reset link is ready" : "Forgot your password?"}
      icon={sent ? <MailCheck /> : <KeyRound />}
      description={
        sent ? (
          <>
            No email was sent to{" "}
            <strong className="text-ink">{email.trim()}</strong>. Use the demo
            link below to try the next step.
          </>
        ) : (
          "Enter your email address to request a demo password reset."
        )
      }
    >
      {sent ? (
        <ActionLink to="/reset-password" className="w-full">
          Open demo reset link <ArrowRight size={16} />
        </ActionLink>
      ) : (
        <form className="space-y-4" onSubmit={submit} noValidate>
          <Input
            type="email"
            label="Email address"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
          />
          <Button type="submit" busy={busy} className="w-full">
            {busy ? "Preparing link…" : "Send Reset Link"}
          </Button>
        </form>
      )}
      <div className="mt-3 flex justify-center">
        <BackToLogin />
      </div>
    </AuthLayout>
  );
}

export function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const { notify, signOut } = useAuth();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const next: Errors = {};
    if (!strongEnough(password)) next.password = passwordError;
    if (!confirm || confirm !== password)
      next.confirm = "Passwords must match.";
    setErrors(next);
    if (Object.keys(next).length) {
      notify("Check the highlighted fields and try again.", true);
      return;
    }
    setBusy(true);
    await demoDelay();
    signOut();
    setDone(true);
    setBusy(false);
    setPassword("");
    setConfirm("");
    notify("Demo password reset complete.");
  }
  return (
    <AuthLayout
      title={done ? "Password reset complete" : "Set a new password"}
      icon={done ? <Check /> : <KeyRound />}
      description={
        done
          ? "You’ve completed the demo reset. No password was stored."
          : "Choose a strong sample password. This demo does not store passwords."
      }
    >
      {done ? (
        <ActionLink to="/login" className="w-full">
          Back to Sign In <ArrowRight size={16} />
        </ActionLink>
      ) : (
        <>
          <form className="space-y-4" noValidate onSubmit={submit}>
            <PasswordInput
              label="New password"
              placeholder="Choose a demo password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              aria-describedby="password-guide"
            />
            <PasswordStrengthIndicator password={password} />
            <PasswordInput
              label="Confirm new password"
              placeholder="Re-enter your password"
              autoComplete="new-password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              error={errors.confirm}
            />
            <Button type="submit" busy={busy} className="w-full">
              {busy ? "Resetting…" : "Reset Password"}
            </Button>
          </form>
          <div className="mt-3 flex justify-center">
            <BackToLogin />
          </div>
        </>
      )}
    </AuthLayout>
  );
}

export function Callback() {
  const [params] = useSearchParams();
  const failed = params.has("error");
  const { social, user, signIn, notify, setSocial } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!social || failed) return;
    const timer = window.setTimeout(() => {
      signIn({
        name: "Alex Morgan",
        email:
          social === "Google"
            ? "alex.google@example.com"
            : "alex.github@example.com",
        provider: social,
        verified: true,
      });
      notify(`Signed in with ${social} (demo).`);
      void navigate("/dashboard", { replace: true });
      setSocial(null);
    }, 1350);
    return () => window.clearTimeout(timer);
  }, [social, failed, navigate, signIn, notify, setSocial]);
  if (!social && user && !failed) return <Navigate to="/dashboard" replace />;
  if (failed || !social)
    return (
      <AuthLayout
        title="Couldn’t complete sign-in"
        icon={<CircleAlert />}
        description="This demo sign-in was interrupted or wasn’t started here. Return to sign in and try again."
      >
        <div className="flex justify-center">
          <BackToLogin />
        </div>
      </AuthLayout>
    );
  return (
    <AuthLayout
      title="Completing your authentication..."
      icon={<ShieldCheck />}
      description={`Simulating sign-in with ${social}. No external account is being connected.`}
    >
      <div
        role="status"
        aria-label="Completing demo sign-in"
        className="flex justify-center p-4 text-brand"
      >
        <LoadingSpinner className="size-8" />
      </div>
      <div className="flex justify-center">
        <Button
          variant="secondary"
          onClick={() => {
            setSocial(null);
            notify("Demo sign-in cancelled.");
            void navigate("/login", { replace: true });
          }}
        >
          Cancel sign-in
        </Button>
      </div>
    </AuthLayout>
  );
}
