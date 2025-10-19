import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditCommand() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    command: "",
    category: "",
    description: "",
    example: ""
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/commands/${id}`)
      .then(res => setForm(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:5000/api/commands/${id}`, form);
    navigate("/");
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-gray-900 text-white rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4">Edit Command</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="command"
          value={form.command || ""}
          onChange={handleChange}
          placeholder="Command"
          className="w-full p-2 bg-gray-800 rounded"
        />
        <input
          name="category"
          value={form.category || ""}
          onChange={handleChange}
          placeholder="Category"
          className="w-full p-2 bg-gray-800 rounded"
        />
        <textarea
          name="description"
          value={form.description || ""}
          onChange={handleChange}
          placeholder="Description"
          className="w-full p-2 bg-gray-800 rounded"
        />
        <textarea
          name="example"
          value={form.example || ""}
          onChange={handleChange}
          placeholder="Example"
          className="w-full p-2 bg-gray-800 rounded"
        />
        <button className="bg-blue-600 hover:bg-blue-700 w-full p-2 rounded">
          Update
        </button>
      </form>
    </div>
  );
}
