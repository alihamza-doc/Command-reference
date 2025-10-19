function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search command..."
      className="border border-gray-300 rounded px-3 py-2 w-1/2 focus:ring-2 focus:ring-blue-500 outline-none"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;
