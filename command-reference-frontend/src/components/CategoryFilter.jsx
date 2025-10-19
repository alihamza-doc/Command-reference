function CategoryFilter({ commands, setCategory }) {
  const categories = [...new Set(commands.map((c) => c.category))];

  return (
    <div className="mb-5 flex flex-wrap gap-2">
      <button
        onClick={() => setCategory("")}
        className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className="bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
