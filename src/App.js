import React, { useState } from "react";

function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    service: "A",
    slot: "Today Evening",
  });

  const [orders, setOrders] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone) {
      alert("Name and Phone are required!");
      return;
    }

    setOrders([...orders, form]);

    setForm({
      name: "",
      phone: "",
      address: "",
      service: "A",
      slot: "Today Evening",
    });
  };

  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        background: "linear-gradient(to right, #74ebd5, #ACB6E5)",
      }}
    >
      <div
        style={{
          maxWidth: "500px",
          margin: "auto",
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "8px",
          background: "white",
        }}
      >
        <h2>Create Order</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Customer Name"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            style={inputStyle}
          />

          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="A">Service A</option>
            <option value="B">Service B</option>
          </select>

          <select
            name="slot"
            value={form.slot}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="Today Evening">Today Evening</option>
            <option value="Tomorrow Morning">Tomorrow Morning</option>
          </select>

          <button type="submit" style={buttonStyle}>
            Create Order
          </button>
        </form>

        <h3 style={{ marginTop: "20px" }}>Orders List</h3>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Service</th>
              <th style={thStyle}>Slot</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => (
              <tr key={index}>
                <td style={tdStyle}>{order.name}</td>
                <td style={tdStyle}>{order.phone}</td>
                <td style={tdStyle}>{order.service}</td>
                <td style={tdStyle}>{order.slot}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ✅ Styles */

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  fontSize: "16px",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  fontSize: "16px",
  cursor: "pointer",
};

const thStyle = {
  border: "1px solid black",
  padding: "8px",
  background: "#eee",
};

const tdStyle = {
  border: "1px solid black",
  padding: "8px",
  textAlign: "center",
};

export default App;