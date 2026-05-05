import { useState } from "react";
import "./App.css";

function App() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  const handleAddItem = () => {
    const trimmedItem = item.trim();

    // Empty validation
    if (trimmedItem === "") {
      setError("Item name cannot be empty.");
      return;
    }

    // Duplicate validation (case-insensitive)
    const exists = items.some(
      (i) => i.name.toLowerCase() === trimmedItem.toLowerCase()
    );

    if (exists) {
      setError("Item already exists in the list.");
      return;
    }

    const newItem = {
      id: Date.now(),
      name: trimmedItem,
      purchased: false
    };

    setItems([...items, newItem]);
    setItem("");
    setError("");
  };

  const handleDelete = (id) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const togglePurchased = (id) => {
    setItems(
      items.map((i) =>
        i.id === id ? { ...i, purchased: !i.purchased } : i
      )
    );
  };

  return (
    <>
      <h8k-navbar header="Grocery List Manager"></h8k-navbar>

      <div className="App">
        <h1>Grocery List</h1>

        <input
          type="text"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          placeholder="Enter grocery item"
          data-testid="item-input"
        />

        <button
          onClick={handleAddItem}
          data-testid="add-button"
        >
          Add Item
        </button>

        {error && (
          <p data-testid="error-message" className="error">
            {error}
          </p>
        )}

        <ul data-testid="grocery-list">
          {items.map((i) => (
            <li key={i.id}>
              <span>
                {i.name} - {i.purchased ? "Purchased" : "Not Purchased"}
              </span>

              <button
                onClick={() => togglePurchased(i.id)}
                data-testid="toggle-button"
              >
                {i.purchased ? "Mark Not Purchased" : "Mark Purchased"}
              </button>

              <button
                onClick={() => handleDelete(i.id)}
                data-testid="delete-button"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;