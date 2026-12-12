import { cities } from "./data/cities";

function App() {
  return (
    <ul>
      {cities.map((city) => (
        <li key={city.id}>{city.flag}{city.nameJp}</li>
      ))}
    </ul>
  );
}

export default App;
