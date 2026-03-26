import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header>
      <div className="header_container">
        <Link to="/">
          <h1>Notes System</h1>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <button onClick={handleLogout}>Logout</button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;