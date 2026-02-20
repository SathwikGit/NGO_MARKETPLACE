import { useState, useEffect } from "react";
import API from "../services/api";
import UserDetails from "../components/UserDetails";

function Surplus() {
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    try {
      const res = await API.get("/items");
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async () => {
    try {
      await API.post("/items", { itemName, quantity });
      setItemName("");
      setQuantity("");
      fetchItems();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteItem = async (id) => {
    try {
      await API.delete(`/items/${id}`);
      fetchItems();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      {/* <UserDetails /> */}

      <h2 style={{ marginBottom: "20px" }}>My Surplus Items</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Item Name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Quantity"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={inputStyle}
        />

        <button style={primaryButton} onClick={addItem}>
          Add Item
        </button>
      </div>

      <div>
        {items.map((item) => (
          <div key={item._id} style={cardStyle}>
            <span>
              {item.itemName} — {item.quantity}
            </span>
            <button style={dangerButton} onClick={() => deleteItem(item._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  marginRight: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const primaryButton = {
  padding: "10px 18px",
  backgroundColor: "#1F5E3B",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const dangerButton = {
  backgroundColor: "#b33939",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "4px",
  cursor: "pointer",
};

const cardStyle = {
  backgroundColor: "#fff",
  padding: "15px",
  marginBottom: "10px",
  borderRadius: "8px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
};

export default Surplus;
