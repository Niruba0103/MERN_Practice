import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [items, setItems] = useState([]);

  // 🔹 GET data from backend
  const fetchItems = async () => {
    const res = await axios.get("http://localhost:5000/api/items");
    setItems(res.data);
  };

  // 🔹 POST data to backend
  const addItem = async () => {
    await axios.post("http://localhost:5000/api/items", {
      name,
      price
    });
    fetchItems();
  };

  // 🔹 DELETE
  const deleteItem = async (id) => {
    await axios.delete(`http://localhost:5000/api/items/${id}`);
    fetchItems();
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div>
      <h2>Item Manager</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />

      <button onClick={addItem}>Add</button>

      <ul>
        {items.map(item => (
          <li key={item._id}>
            {item.name} - {item.price}
            <button onClick={() => deleteItem(item._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;