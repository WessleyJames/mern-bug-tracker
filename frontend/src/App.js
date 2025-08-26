import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [bugs, setBugs] = useState([]);
  const [title, setTitle] = useState("");

  // Fetch all bugs from backend
  const fetchBugs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/bugs");
      setBugs(res.data);
    } catch (err) {
      console.error("Error fetching bugs:", err);
    }
  };

  // Load bugs on page load
  useEffect(() => {
    fetchBugs();
  }, []);

  // Add a new bug
  const addBug = async () => {
    if (!title.trim()) return;
    try {
      await axios.post("http://localhost:5000/api/bugs", { title });
      setTitle("");
      fetchBugs(); // ✅ refresh list after adding
    } catch (err) {
      console.error("Error adding bug:", err);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🐞 Bug Tracker</h1>
      <div>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Enter bug"
        />
        <button onClick={addBug}>Add Bug</button>
      </div>
      <ul>
        {bugs.map(bug => (
          <li key={bug._id}>{bug.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
