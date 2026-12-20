import { useState } from "react";
import { cities } from "./data/cities";
import { spots } from "./data/spots";
import type { Spot } from "./types";
import judgementLabel, { judgementText } from "./constants";
import SpotDetail from "./components/SpotDetail";
import formatPrice from "./utils";
import { photos } from "./data/photos";
import { readings } from "./data/readings";

// カードの右側に出す料金
const cardPrice = (spot: Spot): string => {
  if (spot.judgement === "free") {
    return "無料";
  }
  if (spot.studentPrice !== undefined) {
    return `学生 ${formatPrice(spot.studentPrice, spot.currency)}`;
  }
  return formatPrice(spot.regularPrice, spot.currency);
};

const cityFlag = (spot: Spot) =>
  cities.find((city) => city.id === spot.city)?.flag;

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/・/g, "")
    .replace(/[\u3041-\u3096]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) + 0x60),
    );

function App() {
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  const [query, setQuery] = useState("");
  const [isComposing, setIsComposing] = useState(false);

  const typed = isComposing ? query.replace(/[a-z]+$/i, "") : query;
  const q = normalize(typed);

  const results = spots
    .filter(
      (spot) =>
        normalize(spot.nameJp).includes(q) ||
        [...spot.aliases, ...(readings[spot.id] ?? [])].some((alias) =>
          normalize(alias)
            .split(" ")
            .some((word) => word.startsWith(q)),
        ),
    )
    .sort(
      (a, b) =>
        Number(normalize(b.nameJp).startsWith(q)) -
        Number(normalize(a.nameJp).startsWith(q)),
    );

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

      <section className="hero">
        <div className="hero-inner">
          <h1 className="hero-title">その学割、日本人も使える？</h1>
          <p className="hero-sub">
            ヨーロッパ5都市の観光名所を、日本人学生の目線でチェック
          </p>
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              className="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onCompositionStart={() => setIsComposing(true)}
              onCompositionEnd={() => setIsComposing(false)}
              placeholder="観光名所を検索（例：コロッセオ、Louvre）"
            />
            {q !== "" && results.length > 0 && (
              <ul className="suggestions">
                {results.slice(0, 5).map((spot) => (
                  <li
                    key={spot.id}
                    className="suggestion"
                    onClick={() => setSelectedSpot(spot)}
                  >
                    <span className="suggestion-flag">{cityFlag(spot)}</span>
                    <span className="suggestion-name">{spot.nameJp}</span>
                    <span className={`badge badge-${spot.judgement}`}>
                      {judgementLabel[spot.judgement]}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <main className="main">
        {q === "" ? (
          <>
            <nav className="city-nav">
              {cities.map((city) => (
                <a href={`#${city.id}`} key={city.id}>
                  {city.flag} {city.nameJp}
                </a>
              ))}
            </nav>
            <ul className="city-list">
              {cities.map((city) => {
                const citySpots = spots.filter((spot) => city.id === spot.city);
                return (
                  <li key={city.id} id={city.id} className="city">
                    <h2 className="city-heading">
                      {city.flag} {city.nameJp}
                      <span className="city-count">{citySpots.length}件</span>
                    </h2>
                    <ul className="spot-grid">
                      {citySpots.map((spot) => (
                        <li
                          key={spot.id}
                          className="spot-card"
                          onClick={() => setSelectedSpot(spot)}
                        >
                          {photos[spot.id] && (
                            <img
                              className="spot-photo"
                              src={photos[spot.id].src}
                              alt={spot.nameJp}
                              loading="lazy"
                            />
                          )}
                          <div className="spot-card-main">
                            <span className="spot-name">{spot.nameJp}</span>
                            <span className={`badge badge-${spot.judgement}`}>
                              {judgementLabel[spot.judgement]}{" "}
                              {judgementText[spot.judgement]}
                            </span>
                          </div>
                          <span className="spot-price">{cardPrice(spot)}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </>
        ) : results.length === 0 ? (
          <p className="not-found">この観光名所はまだ登録されていません</p>
        ) : (
          <ul className="spot-grid">
            {results.map((spot) => (
              <li
                key={spot.id}
                className="spot-card"
                onClick={() => setSelectedSpot(spot)}
              >
                {photos[spot.id] && (
                  <img
                    className="spot-photo"
                    src={photos[spot.id].src}
                    alt={spot.nameJp}
                    loading="lazy"
                  />
                )}
                <div className="spot-card-main">
                  <span className="spot-name">{spot.nameJp}</span>
                  <span className={`badge badge-${spot.judgement}`}>
                    {judgementLabel[spot.judgement]}{" "}
                    {judgementText[spot.judgement]}
                  </span>
                </div>
                <span className="spot-price">{cardPrice(spot)}</span>
              </li>
            ))}
          </ul>
        )}
      </main>

      {selectedSpot && (
        <div className="modal-overlay" onClick={() => setSelectedSpot(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <SpotDetail
              spot={selectedSpot}
              onClose={() => setSelectedSpot(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
