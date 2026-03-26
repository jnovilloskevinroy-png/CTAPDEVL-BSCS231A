import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const user = localStorage.getItem("user");

  return (
    <div className="app">
      <BrowserRouter>

        {user && <Navbar />} {/* show navbar only if logged in */}

        <div className="pages">
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              path="/"
              element={user ? <Home /> : <Navigate to="/login" />}
            />

            <Route
              path="/about"
              element={user ? <About /> : <Navigate to="/login" />}
            />
          </Routes>
        </div>

        {user && <Footer />} {/* show footer only if logged in */}

      </BrowserRouter>
    </div>
  );
}

export default App;
