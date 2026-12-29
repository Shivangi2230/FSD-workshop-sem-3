
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const API_URL = "https://fsd-workshop-sem-3.onrender.com/api/documents";

  const [documents, setDocuments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [editId, setEditId] = useState(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  // Get documents from MongoDB
  const fetchDocuments = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Server returned status " + response.status);
      }

      const data = await response.json();

      console.log("Documents received:", data);

      setDocuments(data);
    } catch (error) {
      console.error("Fetch Error:", error);
      alert("Dashboard Error: " + error.message);
    }
  };

  // Load documents when page opens
  useEffect(() => {
    fetchDocuments();
  }, []);

  // Calculate document status
  const getStatus = (date) => {
    const today = new Date();
    const expiry = new Date(date);

    today.setHours(0, 0, 0, 0);

    const days = Math.ceil(
      (expiry - today) / (1000 * 60 * 60 * 24)
    );

    if (days < 0) return "Expired";
    if (days < 7) return "Critical";
    if (days <= 30) return "Expiring";
    if (days <= 90) return "Upcoming";

    return "Valid";
  };

  // Reset form
  const resetForm = () => {
    setName("");
    setCategory("");
    setIssueDate("");
    setExpiryDate("");
    setEditId(null);
  };

  // Add document
  const addDocument = async (e) => {
    e.preventDefault();

    const newDocument = {
      name,
      category,
      issueDate,
      expiryDate,
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newDocument),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || result.message || "Could not add document"
        );
      }

      await fetchDocuments();

      resetForm();
      setShowForm(false);

      alert("Document added successfully!");
    } catch (error) {
      console.error("Add Document Error:", error);
      alert("Add Document Error: " + error.message);
    }
  };

  // Update document
  const updateDocument = async (e) => {
    e.preventDefault();

    const updatedDocument = {
      name,
      category,
      issueDate,
      expiryDate,
    };

    try {
      const response = await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedDocument),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || result.message || "Could not update document"
        );
      }

      await fetchDocuments();

      resetForm();
      setShowForm(false);

      alert("Document updated successfully!");
    } catch (error) {
      console.error("Update Error:", error);
      alert("Update Error: " + error.message);
    }
  };

  // Open document for editing
  const editDocument = (doc) => {
    setEditId(doc._id);
    setName(doc.name);
    setCategory(doc.category);
    setIssueDate(doc.issueDate.slice(0, 10));
    setExpiryDate(doc.expiryDate.slice(0, 10));
    setShowForm(true);
  };

  // Delete document
  const deleteDocument = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || result.message || "Could not delete document"
        );
      }

      await fetchDocuments();

      alert("Document deleted successfully!");
    } catch (error) {
      console.error("Delete Error:", error);
      alert("Delete Error: " + error.message);
    }
  };

  // Dashboard counts
  const valid = documents.filter(
    (doc) => getStatus(doc.expiryDate) === "Valid"
  ).length;

  const expiring = documents.filter(
    (doc) =>
      ["Expiring", "Critical", "Upcoming"].includes(
        getStatus(doc.expiryDate)
      )
  ).length;

  const expired = documents.filter(
    (doc) => getStatus(doc.expiryDate) === "Expired"
  ).length;

  // Search and filter documents
  const filteredDocuments = documents
    .filter((doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter(
      (doc) =>
        filterCategory === "All" ||
        doc.category === filterCategory
    )
    .filter(
      (doc) =>
        filterStatus === "All" ||
        getStatus(doc.expiryDate) === filterStatus
    );

  return (
    <div className="app">

      <header>
        <h2>DocAlert</h2>
        <p>Document Expiry & Renewal Tracker</p>
      </header>

      <main>
        <h1>Dashboard</h1>
        <p>Manage your important documents in one place.</p>

        <div className="summary">

          <div>
            <h3>{documents.length}</h3>
            <p>Total Documents</p>
          </div>

          <div>
            <h3>{valid}</h3>
            <p>Valid</p>
          </div>

          <div>
            <h3>{expiring}</h3>
            <p>Expiring Soon</p>
          </div>

          <div>
            <h3>{expired}</h3>
            <p>Expired</p>
          </div>

        </div>

        <div className="document-section">

          <div className="section-heading">

            <h2>My Documents</h2>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Identity">Identity</option>
              <option value="Education">Education</option>
              <option value="Financial">Financial</option>
              <option value="Other">Other</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Valid">Valid</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Expiring">Expiring</option>
              <option value="Critical">Critical</option>
              <option value="Expired">Expired</option>
            </select>

            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              onClick={() => {
                if (showForm) {
                  resetForm();
                }
                setShowForm(!showForm);
              }}
            >
              + Add Document
            </button>

          </div>

          {showForm && (
            <form onSubmit={editId ? updateDocument : addDocument}>

              <input
                type="text"
                placeholder="Document Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />

              <label>Issue Date</label>

              <input
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                required
              />

              <label>Expiry Date</label>

              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                required
              />

              <button type="submit">
                {editId ? "Update Document" : "Save Document"}
              </button>

            </form>
          )}

          {filteredDocuments.length === 0 ? (

            <p className="empty">
              No documents found. Click Add Document to get started.
            </p>

          ) : (

            filteredDocuments.map((doc) => {

              const daysRemaining = Math.ceil(
                (
                  new Date(doc.expiryDate).setHours(0, 0, 0, 0) -
                  new Date().setHours(0, 0, 0, 0)
                ) / (1000 * 60 * 60 * 24)
              );

              return (
                <div className="document" key={doc._id}>

                  <div>
                    <h3>{doc.name}</h3>

                    <p>{doc.category}</p>

                    <p>
                      Issue Date: {doc.issueDate.slice(0, 10)}
                    </p>

                    <p>
                      Expiry Date: {doc.expiryDate.slice(0, 10)}
                    </p>

                    <p>
                      Status:{" "}
                      <span
                        className={`status ${getStatus(
                          doc.expiryDate
                        ).toLowerCase()}`}
                      >
                        {getStatus(doc.expiryDate)}
                      </span>
                    </p>

                    <p>
                      Remaining Days:{" "}
                      {daysRemaining < 0
                        ? "Expired"
                        : daysRemaining + " days"}
                    </p>
                  </div>

                  <div>
                    <button onClick={() => editDocument(doc)}>
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => deleteDocument(doc._id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              );
            })

          )}

        </div>
      </main>
    </div>
  );
}

export default App;
