// 
import React, { useState, useEffect } from "react";
import "./App.css"; // Optional: add your own styling or Tailwind CSS

const mockPatients = [
  { id: 1, name: "John Doe", age: 32, contact: "123-456-7890", history: "No allergies." },
  { id: 2, name: "Jane Smith", age: 28, contact: "987-654-3210", history: "Diabetic." },
  { id: 3, name: "Alice Johnson", age: 45, contact: "555-123-4567", history: "High blood pressure." },
  { id: 4, name: "Bob Williams", age: 38, contact: "111-222-3333", history: "Recovering from surgery." }
];

function App() {
  const [page, setPage] = useState("home");
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Simulate API fetch
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      try {
        setPatients(mockPatients);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch patients.");
        setLoading(false);
      }
    }, 1000);
  }, []);

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddPatient = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const age = e.target.age.value;
    const contact = e.target.contact.value;
    if (!name || !age || !contact) return;
    const newPatient = {
      id: patients.length + 1,
      name,
      age: parseInt(age),
      contact,
      history: "No history yet."
    };
    setPatients([...patients, newPatient]);
    e.target.reset();
  };

  return (
    <div className="App" style={{ fontFamily: "Arial, sans-serif", padding: "0 20px" }}>
      {/* Header */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0" }}>
        <h1>Jarurat Care</h1>
        <nav>
          <button onClick={() => setPage("home")} style={{ margin: "0 5px" }}>Home</button>
          <button onClick={() => setPage("patients")} style={{ margin: "0 5px" }}>Patients</button>
          <button onClick={() => setPage("about")} style={{ margin: "0 5px" }}>About</button>
        </nav>
      </header>

      {/* Pages */}
      {page === "home" && <h2>Welcome to Jarurat Care Dashboard</h2>}

      {page === "about" && (
        <div>
          <h2>About Jarurat Care</h2>
          <p>This is a demo Patient Records Dashboard built with React.</p>
        </div>
      )}

      {page === "patients" && (
        <div>
          <h2>Patient Records</h2>

          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "5px", marginBottom: "15px", width: "100%" }}
          />

          {/* Add New Patient Form */}
          <form onSubmit={handleAddPatient} style={{ marginBottom: "20px" }}>
            <input name="name" placeholder="Name" required style={{ marginRight: "5px" }} />
            <input name="age" placeholder="Age" type="number" required style={{ marginRight: "5px" }} />
            <input name="contact" placeholder="Contact" required style={{ marginRight: "5px" }} />
            <button type="submit">Add Patient</button>
          </form>

          {/* Loading & Error */}
          {loading && <p>Loading patients...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}

          {/* Patient Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px" }}>
            {filteredPatients.map(patient => (
              <div key={patient.id} style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "5px" }}>
                <h3>{patient.name}</h3>
                <p>Age: {patient.age}</p>
                <p>Contact: {patient.contact}</p>
                <button onClick={() => setSelectedPatient(patient)}>View Details</button>
              </div>
            ))}
          </div>

          {/* Modal */}
          {selectedPatient && (
            <div
              onClick={() => setSelectedPatient(null)}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              <div
                onClick={e => e.stopPropagation()}
                style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "5px", width: "300px" }}
              >
                <h3>{selectedPatient.name}</h3>
                <p>Age: {selectedPatient.age}</p>
                <p>Contact: {selectedPatient.contact}</p>
                <p>Medical History: {selectedPatient.history}</p>
                <button onClick={() => setSelectedPatient(null)} style={{ marginTop: "10px" }}>Close</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
