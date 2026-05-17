import { useEffect, useState } from "react";
import ToyForm from "./ToyForm";
import ToyCard from "./ToyCard";

function App() {
  const [toys, setToys] = useState([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3001/toys")
      .then((res) => res.json())
      .then((data) => setToys(data));
  }, []);

  function handleAddToy(newToy) {
    setToys([...toys, newToy]);
  }

  function handleDeleteToy(deletedToy) {
    setToys(toys.filter((toy) => toy.id !== deletedToy.id));
  }

  function handleUpdateToy(updatedToy) {
    setToys(
      toys.map((toy) => {
        if (toy.id === updatedToy.id) {
          return updatedToy;
        } else {
          return toy;
        }
      })
    );
  }

  return (
    <div>
      <button onClick={() => setShowForm(!showForm)}>Add a Toy</button>

      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}

      <div id="toy-collection">
        {toys.map((toy) => (
          <ToyCard
            key={toy.id}
            toy={toy}
            onDeleteToy={handleDeleteToy}
            onUpdateToy={handleUpdateToy}
          />
        ))}
      </div>
    </div>
  );
}

export default App;