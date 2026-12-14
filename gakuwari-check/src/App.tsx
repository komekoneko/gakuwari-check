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
    <div>
      <header>
        <h1>ヨーロッパ学割チェッカー</h1> <p>最終更新日：{lastUpdated}</p>
      </header>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="観光名所を検索"
      />

      {query === "" ? (
        <ul>
          {cities.map((city) => (
            <li key={city.id}>
              {city.flag} {city.nameJp}
              <ul>
                {spots
                  .filter((spot) => city.id === spot.city)
                  .map((spot) => (
                    <li key={spot.id} onClick={() => setSelectedSpot(spot)}>
                      {spot.nameJp} {judgementLabel[spot.judgement]}
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : results.length === 0 ? (
        <p>この観光名所はまだ登録されていません</p>
      ) : (
        <ul>
          {results.map((spot) => (
            <li key={spot.id} onClick={() => setSelectedSpot(spot)}>
              {judgementLabel[spot.judgement]} {spot.nameJp}
            </li>
          ))}
        </ul>
      )}

      <div>{selectedSpot && <SpotDetail spot={selectedSpot} />}</div>
    </div>
  );
}

export default App;
