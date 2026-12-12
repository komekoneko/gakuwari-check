import { cities } from "./data/cities";
import { spots } from "./data/spots";
import type { Judgement } from "./types/index" 

const judgementLabel: Record<Judgement, string>= {
    available: '○',
    conditional: '△',
    unavailable: '×'
};

function App() {
  return (
    <ul>
      {cities.map((city) => (
        <li key={city.id}>
          {city.flag} {city.nameJp}
          <ul>{spots.filter((spot) => city.id === spot.city).map((spot) => (
            <li key={spot.id}>{spot.nameJp} {judgementLabel[spot.judgement]}</li>
          ))}</ul>
        </li>
      ))}
    </ul>
  );
}

export default App;
