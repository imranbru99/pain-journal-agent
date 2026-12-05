import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { Logo } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";
import type { SessionUser } from "@/lib/types";
import { logout } from "@/server/auth-actions";

const PUBLIC = [
  ["/about", "About"],
  ["/how-it-works", "How it works"],
  ["/sites", "Sites"],
  ["/scale", "Scale"],
  ["/features", "Features"],
  ["/pricing", "Pricing"],
  ["/blog", "Journal"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader({ user }: { user: SessionUser | null; companyName: string }) {
  return (
    <header className="margin-bar">
      <div className="margin-bar-inner">
        <Logo light />
        <nav className="public-nav" aria-label="Public">
          {PUBLIC.map(([href, label]) => (
            <Link key={href} className="public-link" href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="bar-actions">
          <ThemeToggle />
          {user ? (
            <Link className="btn btn-rust" href="/dashboard">
              Open the margin
            </Link>
          ) : (
            <Link className="btn btn-rust" href="/login">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ supportEmail }: { supportEmail: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p style={{ maxWidth: "38rem", margin: 0 }}>
          Pain Margin keeps a site, a score from 0 to 10, and a note. A week insight is the average and the most common
          site. A score of 9 or 10 says contact your clinician. The book does not prescribe pain medicine. Software
          contact: Imran Ahmed, <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>. Desk mail: {supportEmail}.
        </p>
        <nav aria-label="Footer" style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Access</Link>
          <a href="https://github.com/imranbru99">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}

const DESK = [
  ["/dashboard", "Dashboard"],
  ["/entries", "Margin"],
  ["/entries/new", "Log a line"],
  ["/insights", "Week insights"],
  ["/week", "This week"],
  ["/hotspots", "Sites"],
  ["/severe", "Scores 9–10"],
  ["/calendar", "Calendar"],
  ["/export", "CSV"],
  ["/guide", "How to log"],
  ["/notifications", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Password"],
] as const;

function activeHref(path: string, links: readonly (readonly [string, string])[]) {
  return links
    .filter(([href]) => path === href || (href !== "/admin" && path.startsWith(`${href}/`)))
    .sort((a, b) => b[0].length - a[0].length)[0]?.[0];
}

export function DeskShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  const current = activeHref(path, DESK);
  return (
    <div className="desk">
      <aside className="spine">
        <Logo light />
        <p style={{ margin: "0.8rem 0 0", fontSize: "0.9rem" }}>{user.name}</p>
        <p style={{ margin: 0, opacity: 0.8, fontSize: "0.8rem" }}>{user.role}</p>
        <nav aria-label="Margin">
          {DESK.map(([href, label]) => (
            <Link key={href} className="nav-link" href={href} aria-current={current === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          {user.role !== "USER" ? (
            <Link className="nav-link" href="/admin">
              Studio desk
            </Link>
          ) : null}
        </nav>
        <form action={logout} style={{ marginTop: "1rem" }}>
          <button className="btn btn-ghost" type="submit">
            Sign out
          </button>
        </form>
      </aside>
      <div className="sheet">
        <div className="sheet-pad">
          <Disclaimer compact />
          {children}
        </div>
      </div>
    </div>
  );
}

const ADMIN = [
  ["/admin", "Overview"],
  ["/admin/entries", "Entries"],
  ["/admin/insights", "Insights"],
  ["/admin/users", "Accounts"],
  ["/admin/roles", "Roles"],
  ["/admin/permissions", "Permissions"],
  ["/admin/audit", "Audit"],
  ["/admin/jobs", "Jobs"],
  ["/admin/settings", "Settings"],
  ["/admin/blog", "Journal"],
  ["/admin/notifications", "Notices"],
  ["/admin/contacts", "Messages"],
  ["/admin/testimonials", "Quotes"],
  ["/admin/pricing", "Pricing"],
  ["/admin/media", "Media"],
] as const;

export function AdminShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  const current = path === "/admin" ? "/admin" : activeHref(path, ADMIN);
  return (
    <div>
      <div className="band">
        <strong>Studio desk</strong>
        <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", flexWrap: "wrap" }}>
          <span>
            {user.name} · {user.role}
          </span>
          <ThemeToggle />
          <Link className="btn btn-ghost" href="/dashboard">
            Back to the margin
          </Link>
          <form action={logout}>
            <button className="btn btn-ghost" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </div>
      <div className="desk">
        <aside className="rail">
          <nav aria-label="Studio desk">
            {ADMIN.map(([href, label]) => (
              <Link key={href} className="nav-link" href={href} aria-current={current === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="ledger-pad">
          <Disclaimer compact />
          {children}
        </div>
      </div>
    </div>
  );
}
