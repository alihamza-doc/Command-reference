import { useEffect, useState } from "react";
import api from "../api";
import CommandList from "../components/CommandList";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import { Link } from "react-router-dom";

function Home() {
  const [commands, setCommands] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    api.get("/commands").then((res) => setCommands(res.data));
  }, []);

  const filtered = commands.filter(
    (c) =>
      c.command.toLowerCase().includes(search.toLowerCase()) &&
      (category ? c.category === category : true)
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <SearchBar search={search} setSearch={setSearch} />
        <Link
          to="/add"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Add Command
        </Link>
      </div>
      <CategoryFilter commands={commands} setCategory={setCategory} />
      <CommandList commands={filtered} />
    </div>
  );
}

export default Home;
