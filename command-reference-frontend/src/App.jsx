import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddCommand from "./pages/AddCommand";
import EditCommand from "./pages/EditCommand";

function App() {
  return (
    <Router>
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-center mb-8 text-blue-600">
          Command Reference Manager
        </h2>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddCommand />} />
          <Route path="/edit/:id" element={<EditCommand />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
