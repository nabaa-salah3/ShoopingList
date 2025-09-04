import { useState, useEffect } from "react";
import "./style.css";

function ShoppingList() {
  const [shoppinglist, setShoppinglist] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", price: "", img: "" });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const openEdit = (item) => {
    setFormData(item);
    setEditId(item.id);
    setIsOpen(true);
    setMessage("");
  };

  const updateItem = () => {
    if (!formData.name || !formData.img ||parseFloat(formData.price) <= 0) {
      setMessage("Please enter a valid name, price (>0), and image.");
      return;
    }
  
    setShoppinglist(
      shoppinglist.map((item) =>
        item.id === editId ? { ...item, ...formData, price: parseFloat(formData.price) } : item
      )
    );
    setEditId(null);
    setFormData({ name: "", price: "", img: "" });
    setIsOpen(false);
    setMessage("Item updated successfully!");
  };

  const removeAll = () => {
    setShoppinglist([]);
    setMessage("All items removed!");
  };

  const removeItem = (id) => {
    setShoppinglist(shoppinglist.filter((item) => item.id !== id));
    setMessage("Item removed!");
  };

  const addItem = () => {
    if (!formData.name || !formData.img || parseFloat(formData.price) <= 0) {
      setMessage("Please enter a valid name, price (>0), and image.");
      return;
    }
  
    const duplicate = shoppinglist.some(
      (item) => item.name.toLowerCase() === formData.name.toLowerCase()
    );
    if (duplicate) {
      setMessage("Item already exists!");
      return;
    }
    setShoppinglist([...shoppinglist, { id: Date.now(), ...formData, price: parseFloat(formData.price) }]);
    setFormData({ name: "", price: "",  img: "" });
    setIsOpen(false);
    setMessage("Item added successfully!");
  };

  const totalPrice = shoppinglist.reduce((sum, item) => sum + parseFloat(item.price || 0), 0);

  const getPriceColor = (price) => {
    if (price < 20) return "green";
    if (price >= 20 && price <= 50) return "orange";
    if (price > 50) return "red";
    return "black";
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData({ ...formData, img: imageUrl });
    }
  };

  return (
    <div className="shoppinglist-container">
      <header className="header">
        <div className="left-side-header">
          <h1 className="shoppinglist-title">Shopping List</h1>
          <div className="total-price">
          <h2>Total: {totalPrice}$</h2>
        </div>
          <p className="shoppinglist-subtitle">Item : {shoppinglist.length} </p>
        </div>
        <div className="top-buttons">
          <button className="glow-btn" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            Toggle Light/Dark
          </button>
        </div>
        <button className="remove-btn glow-btn" onClick={removeAll}>
          Remove All
        </button>
        <button className="add-item-btn glow-btn" onClick={() => { setIsOpen(true); setMessage(""); }}>
          Add Item
        </button>
      </header>

      {message && <div className="message">{message}</div>}

      {isOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>{editId ? "Update Item" : "Add New Item"}</h2>
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
           
            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
              min="0.01"
            />
           
            <input className="glow-btn"type="file" accept="image/*" onChange={handleImageUpload} required />
            {formData.img && <img src={formData.img} alt="preview" style={{ width: "100px", marginTop: "10px" }} />}
            <div className="modal-act">
              <button className="glow-btn" onClick={editId ? updateItem : addItem}>
                {editId ? "Save" : "Add"}
              </button>
              <button className="glow-btn" onClick={() => setIsOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="table-products">
        <table className="table">
          <thead className="table-header">
            <tr>
              <th>PRODUCT</th>
              <th>PRICE</th>
             
              <th>Edit</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody className="table-body">
            {shoppinglist.map((item) => (
              <tr key={item.id}>
                <td>
                  {item.img && <img src={item.img} alt={item.name} style={{ width: "80px" }} />}
                  {item.name}
                
                </td>
                <td style={{ color: getPriceColor(item.price) }}>{item.price}$</td>
              
                <td>
                  <button className="glow-btn" onClick={() => openEdit(item)}>
                    Edit
                  </button>
                </td>
                <td>
                  <button className="glow-btn" onClick={() => removeItem(item.id)}>
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default ShoppingList;