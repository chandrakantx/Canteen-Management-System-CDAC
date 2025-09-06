// import { Link } from "react-router-dom";
import "./Header.css"; // Import the CSS file

// const Header = () => {
//   return (
//     <nav className="navbar">
//       <div className="logo-container">
//         <h1 className="site-name">
//           <strong>E-Canteen</strong>
//         </h1>
//       </div>
//       <div className="nav-links">
//         <Link to="/" className="nav-link">
//           Home
//         </Link>
//         <Link to="/about" className="nav-link">
//           About Us
//         </Link>
//         <Link to="/contact" className="nav-link">
//           Contact
//         </Link>
//         <Link to="/login" className="nav-link">
//           Login
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Header;

//

import { Link, useNavigate } from "react-router-dom";

const Header = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("userRole");
    setUser(null);
    navigate("/"); // Redirect to home after logout
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px",
        background: "#333",
        color: "white",
      }}
    >
      <div>
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "10px",
          }}
        >
          Home
        </Link>
        <Link
          to="/about"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "10px",
          }}
        >
          About
        </Link>
        <Link to="/contact" style={{ color: "white", textDecoration: "none" }}>
          Contact
        </Link>
      </div>

      <div>
        {user ? (
          <>
            <span>Welcome, {user.replace("studentName")}!</span>
            <button
              onClick={handleLogout}
              style={{ marginLeft: "10px", cursor: "pointer" }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Header;
