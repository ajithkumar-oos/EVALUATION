import { useEffect, useState } from "react";
import API from "./api/axios";

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", rollNumber: "", marks: "" });
  const [editId, setEditId] = useState(null);

  // Fetch students
  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  // Add / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.rollNumber || !form.marks) {
      alert("Fill all fields");
      return;
    }

    const payload = {
      name: form.name,
      rollNumber: Number(form.rollNumber),
      marks: Number(form.marks),
    };

    try {
      if (editId) {
        await API.put(`/students/${editId}`, payload);
        setEditId(null);
      } else {
        await API.post("/students", payload);
      }

      setForm({ name: "", rollNumber: "", marks: "" });
      fetchStudents();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  // Edit
  const handleEdit = (st) => {
    setEditId(st._id);
    setForm({
      name: st.name,
      rollNumber: st.rollNumber,
      marks: st.marks,
    });
  };

  // Delete
  const handleDelete = async (id) => {
    if (!confirm("Delete student?")) return;
    await API.delete(`/students/${id}`);
    fetchStudents();
    if (editId === id) {
      setEditId(null);
      setForm({ name: "", rollNumber: "", marks: "" });
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Student CRUD (React + Node + Mongo)</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />{" "}
        <input
          name="rollNumber"
          placeholder="Roll Number"
          value={form.rollNumber}
          onChange={handleChange}
        />{" "}
        <input
          name="marks"
          placeholder="Marks"
          value={form.marks}
          onChange={handleChange}
        />{" "}
        <button type="submit">{editId ? "Update" : "Add"}</button>{" "}
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({ name: "", rollNumber: "", marks: "" });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>Marks</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="4" align="center">
                No data
              </td>
            </tr>
          ) : (
            students.map((st) => (
              <tr key={st._id}>
                <td>{st.name}</td>
                <td>{st.rollNumber}</td>
                <td>{st.marks}</td>
                <td>
                  <button onClick={() => handleEdit(st)}>Edit</button>{" "}
                  <button onClick={() => handleDelete(st._id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}