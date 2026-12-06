import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route
          path="*"
          element={
            <div className="page">
              <h1>404 - Page Not Found</h1>
              <p>The requested page does not exist.</p>
            </div>
          }
        />
      </Routes>

      <footer>
        <p>Student Portal © 2026</p>
      </footer>
    </div>
  );
}

export default App;