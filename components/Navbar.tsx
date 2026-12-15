"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Главная" },
  { href: "/calculator", label: "Калькулятор" },
  { href: "/dashboard", label: "Дашборд" },
  { href: "/chat", label: "AI Чат" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 48px;
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          background: var(--paper);
          z-index: 50;
        }

        .navbar-logo {
          font-family: 'Instrument Serif', serif;
          font-size: 1.2rem;
          letter-spacing: -0.02em;
          color: var(--ink);
          text-decoration: none;
        }

        .navbar-logo span {
          display: inline-block;
          background: var(--ink);
          color: var(--accent);
          padding: 1px 6px;
          margin-left: 4px;
          font-style: italic;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 2px;
          list-style: none;
        }

        .navbar-links a {
          font-family: 'Geist Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--muted);
          text-decoration: none;
          padding: 8px 14px;
          border: 1px solid transparent;
          transition: all 0.15s;
        }

        .navbar-links a:hover {
          color: var(--ink);
          border-color: var(--border);
        }

        .navbar-links a.active {
          color: var(--ink);
          border-color: var(--ink);
          background: var(--ink);
          color: var(--accent);
        }

        .navbar-cta {
          font-family: 'Geist Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          background: var(--ink);
          color: var(--accent) !important;
          padding: 8px 16px !important;
          border: 1px solid var(--ink) !important;
          text-decoration: none;
          transition: opacity 0.15s !important;
        }

        .navbar-cta:hover { opacity: 0.85; }

        @media (max-width: 768px) {
          .navbar { padding: 16px 24px; }
          .navbar-links { gap: 0; }
          .navbar-links a { padding: 6px 10px; font-size: 0.6rem; }
        }
      `}</style>

      <nav className="navbar">
        <Link href="/" className="navbar-logo">
          Qazaq<span>CFO</span>
        </Link>

        <ul className="navbar-links">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={pathname === link.href ? "active" : ""}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/auth/register" className="navbar-cta">
              Войти →
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}