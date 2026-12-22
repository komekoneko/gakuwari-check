import { spots } from "./data/spots";
import { Routes, Route, Link, NavLink } from "react-router";
import Home from "./pages/Home";
import Contact from "./pages/Contact";

function App() {
  const lastUpdated = spots
    .map((spot) => spot.checkedAt)
    .sort()
    .at(-1);

  return (
    <div className="app">
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="logo">
            🎓 ヨーロッパ学割チェッカー
          </Link>
          <div className="header-ripght">
            <span className="last-updated">最終更新 {lastUpdated}</span>
            <NavLink to="/contact" className="header-link">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              お問い合わせ
            </NavLink>
          </div>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
