import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

function AddCommand() {
  const [form, setForm] = useState({
    command: "",
    category: "",
    description: "",
    example: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/commands", form);
    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 max-w-lg mx-auto"
    >
      <h3 className="text-2xl font-semibold text-center mb-6">
        Add New Command
      </h3>
      {["command", "category", "description", "example"].map((field) => (
        <div key={field} className="mb-4">
          <label className="block mb-1 capitalize font-medium">{field}</label>
          <input
            type="text"
            required
            value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      ))}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        Save
      </button>
    </form>
  );
}

export default AddCommand;
