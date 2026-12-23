import { useState, useEffect } from "react";
import {
  getEquipment,
  addEquipment,
  updateEquipment,
  deleteEquipment
} from "./services/api";

import socket from "./socket";
import "./App.css";
import Login from "./Login";
import Register from "./Register";

function App() {
  const [equipment, setEquipment] = useState([]);

  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("Available");

  const [editId, setEditId] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // Get equipment from database
  const loadEquipment = async () => {
    try {
      const data = await getEquipment();

      if (Array.isArray(data)) {
        setEquipment(data);
      } else {
        setEquipment(data.equipment || []);
      }
    } catch {
      setMessage("Unable to load equipment");
    }
  };
  
  // Load data and listen for live updates
  useEffect(() => {
    const loadData = async () => {
      await loadEquipment();
    };

    loadData();

    socket.on("equipment:created", loadEquipment);
    socket.on("equipment:updated", loadEquipment);
    socket.on("equipment:deleted", loadEquipment);

    return () => {
      socket.off("equipment:created", loadEquipment);
      socket.off("equipment:updated", loadEquipment);
      socket.off("equipment:deleted", loadEquipment);
    };
  }, []);

  // Clear form
  const clearForm = () => {
    setName("");
    setType("");
    setStatus("Available");
    setEditId("");
  };

  // Add or update equipment
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (name.trim() === "" || type.trim() === "") {
      setMessage("Please fill all fields");
      return;
    }

    const equipmentData = {
      name: name,
      type: type,
      status: status
    };

    try {
      if (editId === "") {
        await addEquipment(equipmentData);
        setMessage("Equipment added successfully");
      } else {
        await updateEquipment(editId, equipmentData);
        setMessage("Equipment updated successfully");
      }

      clearForm();
      loadEquipment();
    } catch {
      setMessage("Something went wrong");
    }
  };

  // Edit equipment
  const handleEdit = (item) => {
    setName(item.name);
    setType(item.type);
    setStatus(item.status);
    setEditId(item._id);
    setMessage("");
  };

  // Delete equipment
  const handleDelete = async (id) => {
    const answer = window.confirm(
      "Are you sure you want to delete this equipment?"
    );

    if (answer) {
      try {
        await deleteEquipment(id);
        setMessage("Equipment deleted successfully");
        loadEquipment();
      } catch {
        setMessage("Unable to delete equipment");
      }
    }
  };

  // Search equipment
  const filteredEquipment = equipment.filter((item) => {
    return (
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase())
    );
  });

  // Calculate equipment counts
  const total = equipment.length;

  const available = equipment.filter(
    (item) => item.status === "Available"
  ).length;

  const inUse = equipment.filter(
    (item) => item.status === "In Use"
  ).length;

  const maintenance = equipment.filter(
    (item) => item.status === "Maintenance"
  ).length;
 if (!isLoggedIn) {
  if (showRegister) {
    return (
      <Register
        onRegister={() => setShowRegister(false)}
      />
    );
  }

  return (
    <Login
      onLogin={() => setIsLoggedIn(true)}
      onRegister={() => setShowRegister(true)}
    />
  );
}
  return (
    <div className="main-container">

      <header className="header">
        <div className="brand">
          <div className="header-icon">ET</div>
          <div>
          <h1>Equipment Tracker</h1>
          <p>Manage and monitor your equipment</p>
          </div>
        </div>
       
        
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("username");
            setIsLoggedIn(false);
          }}
        >
          Logout
        </button>
      </header>

      <main className="content">

        <h2>Dashboard Overview</h2>

        <div className="summary-container">

          <div className="summary-card">
            <p>Total Equipment</p>
            <h2>{total}</h2>
          </div>

          <div className="summary-card available-card">
            <p>Available</p>
            <h2>{available}</h2>
          </div>

          <div className="summary-card inuse-card">
            <p>In Use</p>
            <h2>{inUse}</h2>
          </div>

          <div className="summary-card maintenance-card">
            <p>Maintenance</p>
            <h2>{maintenance}</h2>
          </div>

        </div>

        <div className="form-section">

          <h2>{editId === "" ? "Add New Equipment" : "Edit Equipment"}</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Equipment Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter equipment name"
              />
            </div>

            <div className="form-group">
              <label>Equipment Type</label>
              <input
                type="text"
                value={type}
                onChange={(e) => setType(e.target.value)}
                placeholder="Enter equipment type"
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Available">Available</option>
                <option value="In Use">In Use</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>

            <div className="form-buttons">
              <button className="add-button" type="submit">
                {editId === "" ? "Add Equipment" : "Update Equipment"}
              </button>

              {editId !== "" && (
                <button
                  className="cancel-button"
                  type="button"
                  onClick={clearForm}
                >
                  Cancel
                </button>
              )}
            </div>

          </form>

        </div>

        <div className="equipment-section">

          <div className="table-heading">
            <div>
              <h2>Equipment List</h2>
              <p>View and manage all your equipment</p>
            </div>

            <input
              className="search-box"
              type="text"
              placeholder="Search equipment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {message && <p className="message">{message}</p>}

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Equipment Name</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredEquipment.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="empty-message">
                      No equipment found
                    </td>
                  </tr>
                ) : (
                  filteredEquipment.map((item) => (
                    <tr key={item._id}>
                      <td>{item.name}</td>
                      <td>{item.type}</td>
                      <td>
                        <span className={
                          item.status === "Available"
                            ? "status available"
                            : item.status === "In Use"
                            ? "status in-use"
                            : "status maintenance"
                        }>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="edit-button"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(item._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>

      </main>

      <footer>
        Equipment Tracker - Equipment Management System
      </footer>

    </div>
  );
}

export default App;