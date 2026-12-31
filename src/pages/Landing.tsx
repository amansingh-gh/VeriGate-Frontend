import {
  ArrowRight,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  MailCheck,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { ActionLink, Logo } from "../components/ui";
import { useAuth } from "../auth";

const features = [
  {
    title: "Secure Authentication",
    copy: "Give users a consistent sign-in experience with email and password.",
    icon: LockKeyhole,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Google & GitHub Sign-In",
    copy: "Let users sign in with the accounts they already know and trust.",
    icon: Fingerprint,
    color: "bg-violet-50 text-violet-700",
  },
  {
    title: "Email Verification",
    copy: "Confirm email ownership with a simple six-digit verification code.",
    icon: MailCheck,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Role-Based Access Control",
    copy: "Define who can access what with clear roles and permissions.",
    icon: UsersRound,
    color: "bg-amber-50 text-amber-800",
  },
];

function IdentityArtwork() {
  const cards = [
    {
      x: 14,
      y: 78,
      w: 174,
      title: "Identity verified",
      sub: "Email authentication",
      icon: "mail",
      color: "#6ba2ff",
      fill: "#1a2d51",
    },
    {
      x: 390,
      y: 45,
      w: 169,
      title: "Access granted",
      sub: "Session active",
      icon: "check",
      color: "#58e4b6",
      fill: "#15343a",
    },
    {
      x: 27,
      y: 322,
      w: 177,
      title: "Provider linked",
      sub: "Google & GitHub",
      icon: "link",
      color: "#b7a6ff",
      fill: "#29254d",
    },
    {
      x: 388,
      y: 291,
      w: 175,
      title: "Role assigned",
      sub: "Permissions applied",
      icon: "user",
      color: "#77a9ff",
      fill: "#1a2d51",
    },
  ];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 580 410"
      className="relative mx-auto block w-full max-w-[610px]"
    >
      <defs>
        <linearGradient
          id="shield-fill"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#245fe2" />
          <stop offset="1" stopColor="#112b65" />
        </linearGradient>
        <linearGradient
          id="ring-outline"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#2f62bf" />
          <stop offset=".55" stopColor="#254681" />
          <stop offset="1" stopColor="#163258" />
        </linearGradient>
        <radialGradient id="core-light">
          <stop stopColor="#1c50cb" stopOpacity=".37" />
          <stop offset="1" stopColor="#1a4fc2" stopOpacity="0" />
        </radialGradient>
        <pattern
          id="diagram-grid"
          width="25"
          height="25"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M25 0H0V25"
            fill="none"
            stroke="#678cdb"
            strokeOpacity=".21"
          />
        </pattern>
        <radialGradient id="grid-fade">
          <stop offset=".29" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id="diagram-mask">
          <ellipse cx="295" cy="207" rx="284" ry="205" fill="url(#grid-fade)" />
        </mask>
      </defs>
      <rect
        width="580"
        height="410"
        fill="url(#diagram-grid)"
        mask="url(#diagram-mask)"
      />
      <ellipse cx="297" cy="205" rx="215" ry="191" fill="url(#core-light)" />
      <g fill="none" stroke="url(#ring-outline)">
        <circle cx="296" cy="204" r="156" strokeDasharray="4 6" />
        <circle cx="296" cy="204" r="125" />
        <circle cx="296" cy="204" r="95" />
        <circle cx="296" cy="204" r="72" strokeOpacity=".75" />
      </g>
      <g fill="none" stroke="#4679d5" strokeWidth="1.25" strokeDasharray="4 4">
        <path d="M184 111h25l44 58M397 79h-22l-46 85M200 354h21l38-107M392 324h-25l-37-76" />
      </g>
      <g fill="#77a9ff">
        <circle cx="196" cy="111" r="3" />
        <circle cx="382" cy="79" r="3" />
        <circle cx="215" cy="354" r="3" />
        <circle cx="379" cy="324" r="3" />
      </g>
      <g fill="none" stroke="#5286ef" strokeOpacity=".7">
        <path d="M130 201v10m-5-5h10M459 207v10m-5-5h10M298 31v10m-5-5h10M291 369v10m-5-5h10" />
      </g>
      <path
        d="M296 138c18 12 39 19 57 22v40c0 39-23 61-57 78-34-17-57-39-57-78v-40c18-3 39-10 57-22Z"
        fill="#1841a2"
        opacity=".3"
        transform="translate(-30 -25) scale(1.10)"
      />
      <path
        d="M296 142c17 11 35 17 53 21v37c0 34-21 55-53 71-32-16-53-37-53-71v-37c18-4 36-10 53-21Z"
        fill="url(#shield-fill)"
        stroke="#6194ff"
        strokeWidth="1.5"
      />
      <path
        d="M296 154c14 8 29 14 41 17v29c0 27-16 45-41 59-25-14-41-32-41-59v-29c12-3 27-9 41-17Z"
        fill="#244caa"
        fillOpacity=".55"
        stroke="#82aaff"
        strokeOpacity=".32"
      />
      <path
        d="m280 205 11 11 23-24"
        fill="none"
        stroke="#e9f3ff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {cards.map(({ x, y, w, title, sub, icon, color, fill }) => (
        <g key={title} transform={`translate(${x} ${y})`}>
          <rect
            y="5"
            width={w}
            height="63"
            rx="11"
            fill="#050913"
            opacity=".55"
          />
          <rect width={w} height="63" rx="11" fill="#111e36" stroke="#2b4063" />
          <rect x="12" y="15" width="33" height="33" rx="8" fill={fill} />
          <g
            transform="translate(20 23)"
            fill="none"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {icon === "mail" && (
              <>
                <rect x="1" y="2" width="16" height="13" rx="2" />
                <path d="m2 5 7 5 7-5" />
              </>
            )}
            {icon === "check" && (
              <>
                <circle cx="9" cy="9" r="7.5" />
                <path d="m6 9 2 2 4-4" />
              </>
            )}
            {icon === "link" && (
              <path d="m7 11 4-4m-5 1 3-3a3 3 0 0 1 4 4l-2 2m1-1-3 3a3 3 0 0 1-4-4l2-2" />
            )}
            {icon === "user" && (
              <>
                <circle cx="9" cy="5" r="3" />
                <path d="M3 15v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1" />
              </>
            )}
          </g>
          <text x="54" y="27" fontWeight="600" fontSize="13" fill="#f5f8ff">
            {title}
          </text>
          <text x="54" y="45" fontSize="12" fill="#b4c2d9">
            {sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function Landing() {
  const { user } = useAuth();
  return (
    <div>
      <div className="relative isolate overflow-hidden bg-night text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_52%,#132950_0%,#0b1428_43%,#080f20_75%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#6688b51a_1px,transparent_1px),linear-gradient(to_bottom,#6688b51a_1px,transparent_1px)] bg-size-[52px_52px] mask-[radial-gradient(ellipse_at_76%_53%,black,transparent_73%)]"
        />
        <header className="border-b border-white/10">
          <nav
            aria-label="Main navigation"
            className="mx-auto flex min-h-[74px] max-w-[1248px] items-center justify-between gap-3 px-5 sm:px-8"
          >
            <Logo light />
            <div className="flex items-center gap-3 sm:gap-7">
              <a
                href="#features"
                className="hidden min-h-11 items-center rounded-md text-sm font-medium text-slate-300 hover:text-white sm:inline-flex"
              >
                Features
              </a>
              {user ? (
                <ActionLink to="/dashboard">
                  Dashboard <ArrowRight size={16} />
                </ActionLink>
              ) : (
                <>
                  <ActionLink to="/login" variant="dark">
                    Sign In
                  </ActionLink>
                  <ActionLink to="/signup" className="max-sm:hidden">
                    Get Started <ArrowRight size={16} />
                  </ActionLink>
                </>
              )}
            </div>
          </nav>
        </header>
        <main className="mx-auto grid max-w-[1248px] items-center gap-5 px-5 pt-14 pb-7 sm:px-8 lg:min-h-[530px] lg:grid-cols-[1fr_1.04fr] lg:gap-8 lg:py-12">
          <div className="relative">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1.5 text-sm font-medium text-blue-200">
              <span className="size-1.5 rounded-full bg-blue-400" /> Identity &
              access management
            </div>
            <h1 className="text-[clamp(2.65rem,5.05vw,4.55rem)] leading-[1.02] font-bold tracking-[-.065em]">
              One Identity.
              <br />
              Secure Access.
              <br />
              <span className="text-[#83aaff]">Everywhere.</span>
            </h1>
            <p className="mt-5 max-w-[455px] text-base leading-7 text-slate-300 sm:text-lg">
              A single place for sign-in, email verification, and access
              control. Give users a secure way in, without adding friction.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionLink
                to={user ? "/dashboard" : "/signup"}
                className="min-h-12 px-5"
              >
                {user ? "Open Dashboard" : "Get Started"}{" "}
                <ArrowRight size={17} />
              </ActionLink>
              {!user && (
                <ActionLink
                  to="/login"
                  variant="dark"
                  className="min-h-12 px-6"
                >
                  Sign In
                </ActionLink>
              )}
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-slate-300">
              <ShieldCheck size={17} className="shrink-0 text-blue-300" /> Your
              Identity. Your Access. Your Security.
            </p>
          </div>
          <IdentityArtwork />
        </main>
      </div>
      <section
        id="features"
        aria-labelledby="features-title"
        className="border-b border-line bg-canvas px-5 pt-13 pb-16 sm:px-8"
      >
        <div className="mx-auto max-w-[1184px]">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[.16em] text-blue-700 uppercase">
              Core capabilities
            </p>
            <h2
              id="features-title"
              className="mt-2 text-3xl font-bold tracking-[-.045em] sm:text-[36px]"
            >
              A simpler way to manage access
            </h2>
            <p className="mt-2.5 text-sm leading-6 text-slate sm:text-base">
              From the first sign-in to the right permissions.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, copy, icon: Icon, color }) => (
              <article
                key={title}
                className="rounded-xl border border-line bg-white p-5 shadow-[0_2px_3px_#10182805]"
              >
                <div
                  className={`grid size-10 place-items-center rounded-lg ${color}`}
                >
                  <Icon size={19} aria-hidden />
                </div>
                <h3 className="mt-4 text-[15px] font-bold tracking-[-.022em]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <footer className="bg-white px-5 sm:px-8">
        <div className="mx-auto flex max-w-[1184px] flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5">
          <Logo />
          <p className="text-sm text-slate">
            © {new Date().getFullYear()} VeriGate · Authentication demo
          </p>
        </div>
      </footer>
    </div>
  );
}
