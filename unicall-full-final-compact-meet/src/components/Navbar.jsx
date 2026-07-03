export default function Navbar({ activePage, setPage }) {
  const links = [
    { id: "home", label: "Beranda" },
    { id: "login", label: "Login" },
    { id: "dictionary", label: "Kamus SIBI" },
    { id: "about", label: "Tentang Kami" }
  ];

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <button className="brand brand-button" onClick={() => setPage("home")}>
          <div className="logo">UC</div>
          <div className="brand-text">
            <strong>UNICALL</strong>
            <span>Komunikasi Inklusif</span>
          </div>
        </button>

        <div className="nav-menu">
          {links.map((link) => (
            <button
              key={link.id}
              className={`nav-link ${activePage === link.id ? "active" : ""}`}
              onClick={() => setPage(link.id)}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="nav-action">
          <button className="small-btn" onClick={() => setPage("login")}>
            Masuk Room
          </button>
        </div>
      </div>
    </nav>
  );
}
