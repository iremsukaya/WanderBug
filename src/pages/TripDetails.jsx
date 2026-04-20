import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TripContext } from '../context/TripContext';
import { ArrowLeft, CloudRain, Sun, Cloud } from 'lucide-react';
import DragDropItinerary from '../components/DragDropItinerary';
import ExpenseDashboard from '../components/ExpenseDashboard';
import toast from 'react-hot-toast';

export default function TripDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { trips, setActiveTrip, activeTrip } = useContext(TripContext);
  
  const [activeTab, setActiveTab] = useState('itinerary');
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const fetchTrip = () => {
      const trip = trips.find(t => t.id === id);
      if (trip) {
        setActiveTrip(trip);
      }
    };
    if (trips.length > 0) {
      fetchTrip();
    }
  }, [id, trips, setActiveTrip]);

  // Mock geocoding and Weather API integration
  useEffect(() => {
    const fetchWeather = async () => {
      if (!activeTrip?.destination) return;
      try {
        // Mock geocoding logic for demonstration purposes
        // In real app, call geocoding API first, then pass lat/lon to Open-Meteo
        // Using a hardcoded coordinate for demo (e.g. Paris: 48.85, 2.35)
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=48.85&longitude=2.35&current_weather=true`);
        const data = await res.json();
        setWeather(data.current_weather);
      } catch (error) {
        console.error("Failed to fetch weather");
      }
    };

    if (activeTrip) fetchWeather();
  }, [activeTrip]);

  if (!activeTrip) return <div className="loading-state">Loading trip details...</div>;

  const WeatherIcon = () => {
    if (!weather) return null;
    if (weather.weathercode <= 3) return <Sun size={24} color="#f1c40f" />;
    if (weather.weathercode <= 6) return <Cloud size={24} color="#95a5a6" />;
    return <CloudRain size={24} color="#3498db" />;
  };

  return (
    <div className="trip-details-container">
      <header className="trip-header">
        <button className="btn btn-icon btn-outline back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={18} /> Back
        </button>
        <div className="trip-header-info">
          <h1>{activeTrip.title}</h1>
          <p className="destination">{activeTrip.destination}</p>
        </div>
        
        {weather && (
          <div className="weather-widget">
            <WeatherIcon />
            <div className="weather-info">
              <span className="temp">{weather.temperature}°C</span>
              <span className="weather-desc">Forecast</span>
            </div>
          </div>
        )}
      </header>

      <div className="tabs">
        <button className={`tab-btn ${activeTab === 'itinerary' ? 'active' : ''}`} onClick={() => setActiveTab('itinerary')}>
          Itinerary
        </button>
        <button className={`tab-btn ${activeTab === 'expenses' ? 'active' : ''}`} onClick={() => setActiveTab('expenses')}>
          Expenses & Budget
        </button>
        <button className={`tab-btn ${activeTab === 'collaboration' ? 'active' : ''}`} onClick={() => { setActiveTab('collaboration'); toast("Collaboration feature requires email service (Mocked)"); }}>
          Collaboration Team
        </button>
      </div>

      <main className="tab-content">
        {activeTab === 'itinerary' && <DragDropItinerary tripId={id} />}
        {activeTab === 'expenses' && <ExpenseDashboard />}
        {activeTab === 'collaboration' && (
          <div className="collaboration-placeholder">
             <h3>Team Members</h3>
             <ul className="member-list">
               {activeTrip.members?.map(email => <li key={email}>{email} (Member)</li>)}
             </ul>
             <div className="invite-section">
                <input type="email" placeholder="Email to invite" className="input-field" />
                <button className="btn btn-secondary">Send Invite</button>
             </div>
          </div>
        )}
      </main>
    </div>
  );
}
