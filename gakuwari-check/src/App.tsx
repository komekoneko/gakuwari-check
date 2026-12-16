import { useState } from "react";
import { cities } from "./data/cities";
import { spots } from "./data/spots";
import type { Spot } from "./types";
import judgementLabel from "./constants";
import SpotDetail from "./components/SpotDetail";

function App() {
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  const [query, setQuery] = useState("");

  const results = spots.filter(
    (spot) =>
      spot.nameJp.includes(query) ||
      spot.aliases.some((alias) => alias.includes(query)),
  );

  const lastUpdated = spots
    .map((spot) => spot.checkedAt)
    .sort()
    .at(-1);

  return (
    <div className="app">
      <header className="header">
        <h1>ヨーロッパ学割チェッカー</h1>
        <p className="last-updated">最終更新日：{lastUpdated}</p>
      </header>
      <input
        className="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="観光名所を検索"
      />

      {query === "" ? (
        <>
          <nav className="city-nav">
            {cities.map((city) => {
              return (
                <a href={`#${city.id}`} key={city.id}>
                  {city.flag} {city.nameJp}
                </a>
              );
            })}
          </nav>
          <ul className="city-list">
            {cities.map((city) => (
              <li key={city.id} id={city.id} className="city">
                <span className="city-name">
                  {city.flag} {city.nameJp}
                </span>
                <ul className="spot-list">
                  {spots
                    .filter((spot) => city.id === spot.city)
                    .map((spot) => (
                      <li
                        key={spot.id}
                        className="spot-item"
                        onClick={() => setSelectedSpot(spot)}
                      >
                        {spot.nameJp}
                        <span className={`badge badge-${spot.judgement}`}>
                          {judgementLabel[spot.judgement]}
                        </span>
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ul>
        </>
      ) : results.length === 0 ? (
        <p className="not-found">この観光名所はまだ登録されていません</p>
      ) : (
        <ul className="spot-list">
          {results.map((spot) => (
            <li
              key={spot.id}
              className="spot-item"
              onClick={() => setSelectedSpot(spot)}
            >
              {spot.nameJp}
              <span className={`badge badge-${spot.judgement}`}>
                {judgementLabel[spot.judgement]}
              </span>
            </li>
          ))}
        </ul>
      )}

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
