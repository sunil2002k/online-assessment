import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [favourites, setFavourites] = useState([]);
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const res = await API.get("/users/me"); 
      setUser(res.data.user);
      setFavourites(res.data.user.favourites || []);
    } catch (err) {
      navigate("/login"); 
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const toggleFavourite = async (id) => {
    try {
      if (favourites.includes(id)) {
        await API.delete(`/favourites/${id}`);
      } else {
        await API.post(`/favourites/${id}`);
      }
      fetchUser();
    } catch (err) {
      alert("Error updating favourites");
    }
  };

  const handleLogout = async () => {
    try {
      await API.post("/auth/sign-out");
      navigate("/login");
    } catch (err) {
      alert("Logout failed");
    }
  };

  const properties = [
    { id: "1", name: "Modern House" },
    { id: "2", name: "Luxury Villa" },
    { id: "3", name: "City Apartment" },
  ];

  if (!user) return <p>Loading...</p>;

return (
   <div className="dashboard">

  {/* Header */}
  <div className="dashboard-header">
    <div>
      <h2>Dashboard</h2>
      <p><strong>Name:</strong> {user.fullName}</p>
      <p><strong>Role:</strong> {user.role}</p>
    </div>

    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  </div>
    {/* Properties Section */}
    <h3>All Properties</h3>

    {properties.map((p) => (
      <div key={p.id} className="card">
        {p.name}
        <button onClick={() => toggleFavourite(p.id)}>
          {favourites.includes(p.id) ? "Remove ❤️" : "Add ❤️"}
        </button>
      </div>
    ))}

    {/* Favourites Section */}
    <h3 style={{ marginTop: "30px" }}>My Favourites ❤️</h3>

    {favourites.length === 0 ? (
      <p>No favourites yet</p>
    ) : (
      favourites.map((id) => {
        const property = properties.find((p) => p.id === id);

        return (
          <div key={id} className="card">
            {property ? property.name : `Property ${id}`}
            <button onClick={() => toggleFavourite(id)}>
              Remove ❌
            </button>
          </div>
        );
      })
    )}
  </div>
);
}