import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { TripContext } from "../context/TripContext";
import { Plus, MapPin, Calendar, Users, LogOut } from "lucide-react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import toast from "react-hot-toast";

export default function Dashboard() {
  const { currentUser, role } = useContext(AuthContext);
  const { trips, addTrip } = useContext(TripContext);
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [newTripData, setNewTripData] = useState({ title: "", destination: "", startDate: "", endDate: "" });

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully");
      navigate("/");
    } catch (e) {
      toast.error("Logout failed");
    }
  };

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    if (!newTripData.title || !newTripData.destination) return;
    try {
      await addTrip({ ...newTripData, members: [currentUser.email] });
      toast.success("Trip Created Successfully!");
      setShowModal(false);
      setNewTripData({ title: "", destination: "", startDate: "", endDate: "" });
    } catch (error) {
      toast.error("Failed to create trip");
    }
  };

  const canCreateTrip = role === "Trip Planner" || role === "Admin" || role === "Traveler"; // Adjust according to business logic

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Wander<span>Bug 🐞</span></h1>
          <p className="subtitle">Your cute travel companion</p>
        </div>
        <div className="header-actions">
          <span className="role-badge">{role}</span>
          <button className="btn btn-outline" onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="section-header">
          <h2>Your Trips</h2>
          {canCreateTrip && (
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={18} /> New Trip
            </button>
          )}
        </div>

        <div className="trips-grid">
          {trips.length === 0 ? (
            <div className="empty-state">
              <MapPin size={48} className="empty-icon" />
              <h3>No trips planned yet</h3>
              <p>Create a new trip to start your adventure!</p>
            </div>
          ) : (
            trips.map(trip => (
              <div key={trip.id} className="trip-card" onClick={() => navigate(`/trip/${trip.id}`)}>
                <div className="trip-card-image" style={{ backgroundImage: `url('https://source.unsplash.com/featured/?${encodeURIComponent(trip.destination)},travel')` }}>
                  <div className="overlay"></div>
                  <h3>{trip.title}</h3>
                </div>
                <div className="trip-card-content">
                  <p><MapPin size={14} /> {trip.destination}</p>
                  <p><Calendar size={14} /> {trip.startDate ? new Date(trip.startDate).toLocaleDateString() : 'TBD'}</p>
                  <p><Users size={14} /> {trip.members?.length || 1} Members</p>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {showModal && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>Plan a New Trip</h2>
            <form onSubmit={handleCreateTrip}>
              <div className="form-group">
                <label>Trip Title</label>
                <input 
                  type="text" 
                  value={newTripData.title} 
                  onChange={e => {
                    e.target.setCustomValidity("");
                    setNewTripData({ ...newTripData, title: e.target.value });
                  }} 
                  onInvalid={(e) => e.target.setCustomValidity("Please fill out this field.")}
                  required 
                  placeholder="E.g. Summer Vacation" 
                />
              </div>
              <div className="form-group">
                <label>Destination</label>
                <input 
                  type="text" 
                  value={newTripData.destination} 
                  onChange={e => {
                    e.target.setCustomValidity("");
                    setNewTripData({ ...newTripData, destination: e.target.value });
                  }} 
                  onInvalid={(e) => e.target.setCustomValidity("Please fill out this field.")}
                  required 
                  placeholder="E.g. Paris, France" 
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Start Date</label>
                  <input type="date" value={newTripData.startDate} onChange={e => setNewTripData({ ...newTripData, startDate: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input type="date" value={newTripData.endDate} onChange={e => setNewTripData({ ...newTripData, endDate: e.target.value })} />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-text" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Trip</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
