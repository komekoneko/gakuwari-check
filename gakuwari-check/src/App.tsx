import { useState } from "react";
import { cities } from "./data/cities";
import { spots } from "./data/spots";
import type { Spot } from "./types/index";
import  judgementLabel  from "./constants";
import  SpotDetail from "./components/SpotDetail"


function App() {
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  const [query, setQuery] = useState("");

  const results = spots.filter((spot) => {
    return(
    spot.nameJp.includes(query) || spot.aliases.some((alias) => alias.includes(query))
    )
  })
  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="観光名所を検索" />
        <p>{results.length}</p>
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
      <div>
        {selectedSpot && <SpotDetail spot={selectedSpot} />}
      </div>
    </div>
  );
}

export default App;
