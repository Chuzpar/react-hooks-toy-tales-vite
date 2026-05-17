import { useEffect, useState } from "react";
import ToyForm from "./ToyForm";
import ToyCard from "./ToyCard";

const API_URL = "http://localhost:3001/toys";

function App() {
  const [toys, setToys] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((toysData) => setToys(toysData));
  }, []);

  function handleAddToy(newToy) {
    setToys([...toys, newToy]);
  }
function handleDeleteToy(id) {
  const updatedToys = toys.filter((toy) => toy.id !== id);
  setToys(updatedToys);
}
  return (
    <div>
      <ToyForm onAddToy={handleAddToy} />
      <div id="toy-collection">
        {toys.map((toy) => (
          <ToyCard key={toy.id} toy={toy} />
        ))}
      </div>
    </div>
  );
}

export default App;