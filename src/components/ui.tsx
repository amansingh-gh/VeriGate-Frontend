import {
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  Eye,
  EyeOff,
  LoaderCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  useId,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";

export const textLink =
  "inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 hover:text-blue-900 hover:underline";
const control =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-65";
const variants = {
  primary: "bg-brand text-white hover:bg-blue-700 shadow-sm",
  secondary: "border border-line bg-white text-ink hover:bg-slate-50",
  dark: "border border-white/20 bg-white/[0.04] text-white hover:bg-white/10",
};
type Variant = keyof typeof variants;

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="VeriGate home"
      className={`inline-flex min-h-11 w-fit items-center gap-2.5 rounded-md text-[22px] font-bold tracking-[-.055em] ${light ? "text-white" : "text-ink"}`}
    >
      <span className="grid size-9 place-items-center rounded-[10px] border border-blue-400/35 bg-brand text-white shadow-[0_2px_8px_#2563eb40]">
        <ShieldCheck size={21} strokeWidth={2} aria-hidden />
      </span>
      VeriGate
    </Link>
  );
}

export function ActionLink({
  to,
  children,
  variant = "primary",
  className = "",
}: {
  to: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link to={to} className={`${control} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function LoadingSpinner({
  className = "size-4",
}: {
  className?: string;
}) {
  return (
    <LoaderCircle
      aria-hidden
      className={`${className} motion-safe:animate-spin`}
    />
  );
}

export function Button({
  children,
  variant = "primary",
  busy,
  className = "",
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  busy?: boolean;
}) {
  return (
    <button
      type="button"
      {...props}
      aria-busy={busy || undefined}
      disabled={busy || disabled}
      className={`${control} ${variants[variant]} ${className}`}
    >
      {busy && <LoadingSpinner />}
      {children}
    </button>
  );
}

type Field = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  trailing?: ReactNode;
};
export function Input({
  label,
  error,
  trailing,
  id,
  className = "",
  ...props
}: Field) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <div className="space-y-1.5">
      <label htmlFor={fieldId} className="block text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          {...props}
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${fieldId}-error` : props["aria-describedby"]
          }
          className={`h-11 w-full rounded-lg border bg-white px-3 text-base placeholder:text-muted focus:border-brand sm:text-sm ${error ? "border-red-500" : "border-[#cbd3df]"} ${trailing ? "pr-12" : ""} ${className}`}
        />
        {trailing && (
          <div className="absolute inset-y-0 right-0">{trailing}</div>
        )}
      </div>
      {error && (
        <p id={`${fieldId}-error`} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordInput(props: Field) {
  const [show, setShow] = useState(false);
  return (
    <Input
      {...props}
      type={show ? "text" : "password"}
      trailing={
        <button
          type="button"
          aria-label={`Show ${props.label.toLowerCase()}`}
          aria-pressed={show}
          onClick={() => setShow(!show)}
          className="grid size-11 place-items-center rounded-lg text-muted hover:text-ink"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      }
    />
  );
}

export const strength = (password: string) =>
  Number(password.length >= 8) +
  Number(/[a-z]/.test(password) && /[A-Z]/.test(password)) +
  Number(/\d/.test(password)) +
  Number(/[^A-Za-z\d\s]/.test(password));
export function PasswordStrengthIndicator({ password }: { password: string }) {
  const score = strength(password);
  const colors = [
    "bg-line",
    "bg-red-500",
    "bg-amber-500",
    "bg-brand",
    "bg-emerald-600",
  ];
  return (
    <div id="password-guide" className="space-y-1.5">
      <div aria-hidden className="grid grid-cols-4 gap-1.5">
        {colors.slice(1).map((color, i) => (
          <span
            key={color}
            className={`h-1 rounded-full ${i < score ? colors[score] : colors[0]}`}
          />
        ))}
      </div>
      <p className="text-sm text-slate">
        {password && (
          <strong>
            {["Very weak", "Weak", "Fair", "Good", "Strong"][score]}.{" "}
          </strong>
        )}
        Use 8+ characters and mix uppercase, lowercase, numbers or symbols.
      </p>
    </div>
  );
}

export function Checkbox({
  children,
  error,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  children: ReactNode;
  error?: string;
}) {
  const id = useId();
  return (
    <div>
      <label className="flex min-h-11 w-fit cursor-pointer items-center gap-2.5 text-sm text-slate">
        <input
          {...props}
          type="checkbox"
          aria-invalid={!!error}
          aria-describedby={error ? id : undefined}
          className="size-4 shrink-0 accent-brand"
        />
        {children}
      </label>
      {error && (
        <p id={id} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function GoogleIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 48 48">
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.8 6.1-14.9Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5c-1.8 1.2-4.2 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20.4 20.4 0 0 0 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.6 27.6a12.2 12.2 0 0 1 0-7.2v-5.2H5.8a20 20 0 0 0 0 17.6l6.8-5.2Z"
      />
      <path
        fill="#EA4335"
        d="M24 12c3 0 5.7 1 7.9 3l5.8-5.7A19.6 19.6 0 0 0 24 4 20.4 20.4 0 0 0 5.8 15.2l6.8 5.2C14.2 15.6 18.7 12 24 12Z"
      />
    </svg>
  );
}

export function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54l-.01-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .72 2.11.92 3.27.38.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.77 10.77 0 0 1 5.64 0c2.14-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.28-5.14 5.55.4.35.77 1.03.77 2.08v3.66c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  );
}

export function SocialLoginButton({
  provider,
  onClick,
  disabled,
}: {
  provider: "Google" | "GitHub";
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <Button
      variant="secondary"
      onClick={onClick}
      disabled={disabled}
      className="w-full"
      aria-describedby="oauth-note"
    >
      {provider === "Google" ? <GoogleIcon /> : <GitHubIcon />} Continue with{" "}
      {provider}
    </Button>
  );
}
export const GoogleButton = (props: {
  onClick: () => void;
  disabled?: boolean;
}) => <SocialLoginButton provider="Google" {...props} />;
export const GitHubButton = (props: {
  onClick: () => void;
  disabled?: boolean;
}) => <SocialLoginButton provider="GitHub" {...props} />;

export function Divider() {
  return (
    <div className="flex items-center gap-3 text-sm font-medium tracking-wide text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
      OR CONTINUE WITH
    </div>
  );
}

export function OTPInput({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor="otp" className="mb-2 block text-sm font-semibold">
        Verification code
      </label>
      <div className="relative rounded-lg focus-within:ring-2 focus-within:ring-brand focus-within:ring-offset-2">
        <input
          id="otp"
          value={value}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          onChange={(e) =>
            onChange(e.target.value.replace(/\D/g, "").slice(0, 6))
          }
          aria-invalid={!!error}
          aria-describedby={error ? "otp-error" : "otp-demo"}
          className="absolute inset-0 z-10 w-full cursor-text opacity-0"
        />
        <div aria-hidden="true" className="grid grid-cols-6 gap-1.5 sm:gap-2">
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              className={`grid h-12 place-items-center rounded-lg border bg-white text-lg font-semibold ${i === value.length ? "border-brand" : "border-[#cbd3df]"}`}
            >
              {value[i] || <span className="text-muted">·</span>}
            </span>
          ))}
        </div>
      </div>
      {error && (
        <p id="otp-error" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function ToastNotification({
  message,
  error,
  onClose,
}: {
  message: string;
  error?: boolean;
  onClose: () => void;
}) {
  const Icon = error ? CircleAlert : CheckCircle2;
  return (
    <div className="fixed inset-x-4 bottom-4 z-50 ml-auto flex max-w-sm items-center gap-3 rounded-xl border border-line bg-white py-1 pr-1 pl-4 text-sm font-medium shadow-lg">
      <Icon
        size={19}
        className={`shrink-0 ${error ? "text-red-700" : "text-emerald-700"}`}
        aria-hidden
      />
      <span role={error ? "alert" : "status"} className="flex-1">
        {message}
      </span>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={onClose}
        className="grid size-11 shrink-0 place-items-center rounded-lg text-slate hover:bg-canvas"
      >
        <X size={17} />
      </button>
    </div>
  );
}

export function AuthCard({
  title,
  description,
  icon,
  children,
}: {
  title: string;
  description: ReactNode;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="w-full rounded-2xl border border-line bg-white p-5 shadow-[0_12px_45px_-26px_#10182850] sm:p-8">
      <header className="mb-6 text-center">
        <Logo />
        {icon && (
          <div className="mx-auto mt-5 grid size-12 place-items-center rounded-xl bg-blue-50 text-blue-700">
            {icon}
          </div>
        )}
        <h1 className="mt-4 text-[27px] leading-tight font-bold tracking-[-.045em]">
          {title}
        </h1>
        <div className="mt-2 text-sm leading-6 break-words text-slate">
          {description}
        </div>
      </header>
      {children}
    </section>
  );
}

export function AuthLayout(props: Parameters<typeof AuthCard>[0]) {
  return (
    <div className="flex min-h-dvh flex-col bg-[radial-gradient(ellipse_at_top,#eaf1ff,transparent_58%)]">
      <div className="mx-auto w-full max-w-7xl px-5 pt-4 sm:px-8">
        <Link to="/" className={textLink}>
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>
      <main className="mx-auto flex w-full max-w-[492px] flex-1 items-center px-4 py-6 sm:px-6 sm:py-8">
        <AuthCard {...props} />
      </main>
      <footer className="px-4 pb-6 text-center text-sm text-slate">
        VeriGate authentication demo · No real credentials needed
      </footer>
    </div>
  );
}
