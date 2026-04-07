import { useEffect, useState } from "react";

function App() {
  const [formData, setFormData] = useState({})
  const [tasks, setTasks] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [editId, setEditId] = useState(null);

  const apiUrl = "http://localhost:5000/api/tasks";

  const fetchTasks = async () => {
    try {
      const res = await fetch(apiUrl);

 

      const data = await res.json();
      

    } 

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await fetch(`${apiUrl}/${editId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
        setEditId(null);
      } else {
        await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
      }

      setFormData({
        title: "",
        status: "pending",
        description: "",
      });

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`${apiUrl}/${id}`, {
        method: "DELETE",
      });

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const editTask = async (id) => {
    try {
      const res = await fetch(`${apiUrl}/${id}`);

      if (!res.ok) {
        throw new Error("Failed to fetch task");
      }

      const data = await res.json();
      const selectedTask = data?.task || data;

      setFormData({
        title: selectedTask?.title || "",
        status: selectedTask?.status || "pending",
        description: selectedTask?.description || "",
      });

      setEditId(id);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredTasks = tasks.filter((task) =>
    task.title?.toLowerCase().includes(searchText.toLowerCase().trim())
  );

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "24px" }}>
      <div style={{ marginBottom: "16px" }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search by title..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: "100%", maxWidth: "320px" }}
        />
      </div>

      <div className="card p-4 mb-4" style={{ marginBottom: "16px" }}>
        <h4>{editId ? "Edit Task" : "Add Task"}</h4>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            className="form-control mb-2"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            style={{ display: "block", width: "100%", marginBottom: "8px" }}
          />

          <select
            name="status"
            className="form-control mb-2"
            value={formData.status}
            onChange={handleChange}
            style={{ display: "block", width: "100%", marginBottom: "8px" }}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <textarea
            name="description"
            className="form-control mb-2"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            style={{ display: "block", width: "100%", marginBottom: "8px" }}
          />

          <button type="submit" className="btn btn-primary">
            {editId ? "Update" : "Submit"}
          </button>
        </form>
      </div>

      <div className="card p-4">
        <h4>Task List</h4>

        {filteredTasks.length === 0 && <p>No Data Found</p>}

        {filteredTasks.map((task) => (
          <div
            key={task._id}
            className="border p-3 mb-2 d-flex justify-content-between align-items-center"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              padding: "12px",
              marginBottom: "8px",
              border: "1px solid #ddd",
            }}
          >
            <div>
              <h5>{task.title}</h5>
              <p>{task.description}</p>
              <span>{task.status}</span>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button type="button" onClick={() => editTask(task._id)}>
                Edit
              </button>

              <button type="button" onClick={() => deleteTask(task._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
