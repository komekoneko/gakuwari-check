import { useState, type KeyboardEvent } from "react";
import { cities } from "../data/cities";
import { spots } from "../data/spots";
import { type Judgement, type Spot } from "../types";
import judgementLabel, { judgementText } from "../constants";
import SpotDetail from "../components/SpotDetail";
import { readings } from "../data/readings";
import SpotCard from "../components/SpotCard";

const cityFlag = (spot: Spot) =>
  cities.find((city) => city.id === spot.city)?.flag;

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/・/g, "")
    .replace(/[\u3041-\u3096]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) + 0x60),
    );

const FILTERS: (Judgement | "all")[] = [
  "all",
  "available",
  "conditional",
  "free",
  "unavailable",
];

function Home() {
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  const [query, setQuery] = useState("");
  const [isComposing, setIsComposing] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isOpen, setIsOpen] = useState(true);
  const [filter, setFilter] = useState<Judgement | "all">("all");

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

  const filteredSpots = spots.filter(
    (spot) => filter === "all" || spot.judgement === filter,
  );

  const count = Math.min(results.length, 5);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex(Math.min(activeIndex + 1, count - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(Math.max(activeIndex - 1, -1));
    }
    if (e.key === "Enter" && activeIndex !== -1) {
      setSelectedSpot(results[activeIndex]);
    }
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <>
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
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(-1);
                setIsOpen(true);
              }}
              onCompositionStart={() => setIsComposing(true)}
              onCompositionEnd={() => setIsComposing(false)}
              placeholder="観光名所を検索（例：コロッセオ、Louvre）"
              onKeyDown={handleKeyDown}
            />
            {q !== "" && results.length > 0 && isOpen && (
              <ul className="suggestions">
                {results.slice(0, 5).map((spot, index) => (
                  <li
                    key={spot.id}
                    className={
                      index === activeIndex ? "suggestion active" : "suggestion"
                    }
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
              {cities
                .filter((city) =>
                  filteredSpots.some((spot) => spot.city === city.id),
                )
                .map((city) => (
                  <a href={`#${city.id}`} key={city.id}>
                    {city.flag} {city.nameJp}
                  </a>
                ))}
            </nav>
            <div className="filter-bar">
              <span className="filter-title">学割</span>
              <div className="filter-group">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={
                      f === filter ? "filter-chip active" : "filter-chip"
                    }
                    onClick={() => setFilter(f)}
                  >
                    {f !== "all" && <span className={`dot dot-${f}`} />}
                    {f === "all" ? "すべて" : judgementText[f]}
                    <span className="num">{/* ここに件数 */}</span>
                  </button>
                ))}
              </div>
              <span className="filter-result">
                {filteredSpots.length}件の名所
              </span>
            </div>
            <ul className="city-list">
              {cities.map((city) => {
                const citySpots = filteredSpots.filter(
                  (spot) => city.id === spot.city,
                );
                if (citySpots.length === 0) return null;
                return (
                  <li key={city.id} id={city.id} className="city">
                    <h2 className="city-heading">
                      {city.flag} {city.nameJp}
                      <span className="city-count">{citySpots.length}件</span>
                    </h2>
                    <ul className="spot-grid">
                      {citySpots.map((spot) => (
                        <SpotCard
                          key={spot.id}
                          spot={spot}
                          onSelect={setSelectedSpot}
                        />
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
              <SpotCard key={spot.id} spot={spot} onSelect={setSelectedSpot} />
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
    </>
  );
}

export default Home;
