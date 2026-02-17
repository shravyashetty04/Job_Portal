import { Link, useLocation } from 'react-router-dom';
import { StatusBadge } from './StatusBadge';

export function Layout({ children }: { children: React.ReactNode }) {
  const loc = useLocation();
  const nav = [
    { to: '/resume/builder', label: 'Builder' },
    { to: '/resume/preview', label: 'Preview' },
    { to: '/resume/proof', label: 'Proof' }
  ];

  return (
    <div className="layout">
      <nav className="nav" data-noprint>
        <Link to="/resume" className="nav-brand">AI Resume Builder</Link>
        <div className="nav-links">
          {nav.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link ${loc.pathname === to ? 'active' : ''}`}
            >
              {label}
            </Link>
          ))}
          <StatusBadge />
        </div>
      </nav>
      <main className="main">{children}</main>
    </div>
  );
}
