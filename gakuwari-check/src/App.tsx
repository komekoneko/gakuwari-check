import { spots } from "./data/spots";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";

function App() {
  const lastUpdated = spots
    .map((spot) => spot.checkedAt)
    .sort()
    .at(-1);

  return (
    <div className="app">
      <header className="site-header">
        <div className="site-header-inner">
          <span className="logo">🎓 ヨーロッパ学割チェッカー</span>
          <span className="last-updated">最終更新 {lastUpdated}</span>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
