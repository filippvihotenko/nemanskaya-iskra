import { Link, NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Главная" },
  { to: "/catalog", label: "Каталог" },
  { to: "/quiz", label: "Подбор" },
  { to: "/payback", label: "Окупаемость" },
  { to: "/request", label: "Заявка" }
];

export default function Layout() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <Link to="/" className="brand">
          <span className="brand-mark">NI</span>
          <div>
            <strong>Неманская искра</strong>
            <p>Подбор и оценка эффективности профессионального оборудования</p>
          </div>
        </Link>

        <nav className="nav">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/admin/login" className="nav-link subtle-admin">
            Админ
          </NavLink>
        </nav>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
