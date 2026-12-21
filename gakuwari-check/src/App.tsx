import { spots } from "./data/spots";
import { Routes, Route, Link } from "react-router";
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
            <Link to="/contact" className="header-link">
              問い合わせ
            </Link>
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
