import { Link } from "react-router-dom";

function CommandList({ commands }) {
  if (commands.length === 0)
    return <p className="text-gray-500 text-center">No commands found.</p>;

  return (
    <div className="flex flex-col gap-4">
      {commands.map((c) => (
        <div
          key={c._id}
          className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition"
        >
          <div className="flex justify-between items-center">
            <p className="font-mono font-semibold">{c.command}</p>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {c.category}
            </span>
          </div>
          <p className="text-gray-700 mt-2">{c.description}</p>
          <code className="block bg-gray-100 p-2 rounded mt-2">{c.example}</code>
          <button
            onClick={() => navigator.clipboard.writeText(c.command)}
            className="mt-3 bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 text-sm"
          >
            Copy
          </button>
           <div className="flex justify-end gap-2 mt-3">
        <Link
          to={`/edit/${commands._id}`}
          className="bg-yellow-500 text-black px-3 py-1 rounded hover:bg-yellow-600"
        >
          Edit
        </Link>
      </div>
        </div>
      ))}
    </div>
  );
}

export default CommandList;
