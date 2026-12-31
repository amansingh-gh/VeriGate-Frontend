import {
  CircleCheck,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth";
import { Button, GitHubIcon, GoogleIcon, Logo } from "../components/ui";

const navigation = [
  { name: "Overview", key: "overview", icon: LayoutDashboard },
  { name: "Profile", key: "profile", icon: UserRound },
  { name: "Security", key: "security", icon: ShieldCheck },
] as const;

export default function Dashboard() {
  const { user, signOut, notify } = useAuth();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const selected = params.get("view");
  const view =
    selected === "profile" || selected === "security" ? selected : "overview";
  if (!user) return null;
  const initials = user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => Array.from(name)[0])
    .join("")
    .toUpperCase();
  const ProviderIcon =
    user.provider === "Google"
      ? GoogleIcon
      : user.provider === "GitHub"
        ? GitHubIcon
        : UserRound;
  function logout() {
    signOut();
    notify("You’re signed out of the demo.");
    void navigate("/login", { replace: true });
  }
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[238px_minmax(0,1fr)]">
      <aside className="flex min-w-0 flex-col gap-4 border-b border-line bg-white px-5 py-4 lg:min-h-dvh lg:border-r lg:border-b-0 lg:p-6">
        <div className="flex items-center justify-between gap-2">
          <Logo />
          <Button variant="secondary" className="lg:hidden" onClick={logout}>
            <LogOut size={16} /> Sign Out
          </Button>
        </div>
        <nav
          aria-label="Account navigation"
          className="flex flex-wrap gap-1 lg:mt-5 lg:flex-col"
        >
          {navigation.map(({ name, key, icon: Icon }) => (
            <button
              key={key}
              type="button"
              aria-current={view === key ? "page" : undefined}
              onClick={() => setParams(key === "overview" ? {} : { view: key })}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-2.5 text-sm font-semibold sm:px-3 ${view === key ? "bg-blue-50 text-blue-800" : "text-slate hover:bg-canvas"}`}
            >
              <Icon size={17} aria-hidden />
              {name}
            </button>
          ))}
        </nav>
        <Button
          variant="secondary"
          className="mt-auto hidden lg:inline-flex"
          onClick={logout}
        >
          <LogOut size={16} /> Sign Out
        </Button>
      </aside>
      <main className="min-w-0 px-5 py-9 sm:px-9 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold tracking-wider text-blue-700 uppercase">
            My account
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-[-.045em] break-words sm:text-4xl">
            {view === "overview"
              ? `Welcome, ${user.name.split(/\s+/)[0]}`
              : view === "profile"
                ? "Your profile"
                : "Account security"}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate">
            This is a account simulation.
          </p>
          <div
            className={`mt-7 grid items-start gap-5 ${view === "overview" ? "xl:grid-cols-2" : "max-w-xl"}`}
          >
            {view !== "security" && (
              <section
                aria-labelledby="profile-title"
                className="rounded-2xl border border-line bg-white p-5 sm:p-6"
              >
                <h2 id="profile-title" className="text-lg font-bold">
                  Profile
                </h2>
                <div className="mt-5 flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-full bg-blue-100 font-bold text-blue-800"
                  >
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold break-words">{user.name}</p>
                    <p className="mt-1 text-sm break-all text-slate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="text-slate">Sign-in provider</dt>
                    <dd className="inline-flex items-center gap-2 font-semibold">
                      <ProviderIcon size={17} />
                      {user.provider}
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="text-slate">Email status</dt>
                    <dd
                      className={`rounded-full px-2.5 py-1 font-semibold ${user.verified ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"}`}
                    >
                      {user.verified ? "Verified in demo" : "Not verified"}
                    </dd>
                  </div>
                </dl>
              </section>
            )}
            {view !== "profile" && (
              <section
                aria-labelledby="security-title"
                className="rounded-2xl border border-line bg-white p-5 sm:p-6"
              >
                <div className="grid size-10 place-items-center rounded-lg bg-blue-50 text-blue-700">
                  <ShieldCheck size={21} aria-hidden />
                </div>
                <h2 id="security-title" className="mt-4 text-lg font-bold">
                  Security overview
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate">
                  {user.verified
                    ? "This demo account has a verified email status."
                    : "This demo sign-in didn’t verify your email. Try the signup flow to see email verification in action."}
                </p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-2.5 py-1.5 text-sm font-semibold text-emerald-800">
                  <CircleCheck size={16} /> Demo session active
                </p>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
