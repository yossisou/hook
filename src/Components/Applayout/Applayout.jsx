import { Outlet, Link } from "react-router-dom";

const AppLayout = () => {
  return (
    <div className="main-container">
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/movies" style={{ marginRight: "10px" }}>Movies</Link>
        <Link to="/add">Add Movie</Link>
      </nav>

      <Outlet />
    </div>
  );
};

export default AppLayout;
