import { useState } from "react";
import { cities } from "./data/cities";
import { spots } from "./data/spots";
import type { Judgement, Spot } from "./types/index";

const judgementLabel: Record<Judgement, string> = {
  available: "○",
  conditional: "△",
  unavailable: "×",
};

function App() {
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  return (
    <div>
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
        {selectedSpot && <p>{selectedSpot.nameJp}</p>}
      </div>
    </div>
  );
}

export default App;
