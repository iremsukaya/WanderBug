import { createContext, useState, useEffect, useContext } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { AuthContext } from "./AuthContext";

export const TripContext = createContext();

export const TripProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext);
  const [trips, setTrips] = useState([]);
  const [activeTrip, setActiveTrip] = useState(null);
  const [itinerary, setItinerary] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all trips accessible by user
  useEffect(() => {
    if (!currentUser) return;
    const q = query(collection(db, "trips"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tripsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTrips(tripsData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [currentUser]);

  // Fetch details (itinerary, expenses) for active trip
  useEffect(() => {
    if (!activeTrip) return;

    // Itinerary listener
    const itineraryQuery = query(collection(db, `trips/${activeTrip.id}/itinerary`));
    const unsubscribeItinerary = onSnapshot(itineraryQuery, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      items.sort((a, b) => new Date(a.date) - new Date(b.date) || a.order - b.order);
      setItinerary(items);
    });

    // Expenses listener
    const expensesQuery = query(collection(db, `trips/${activeTrip.id}/expenses`));
    const unsubscribeExpenses = onSnapshot(expensesQuery, (snapshot) => {
      setExpenses(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubscribeItinerary();
      unsubscribeExpenses();
    };
  }, [activeTrip]);

  // Helper functions
  const addTrip = async (tripData) => {
    await addDoc(collection(db, "trips"), { ...tripData, createdBy: currentUser.email, createdAt: new Date() });
  };

  const addItineraryItem = async (itemData) => {
    if (!activeTrip) return;
    await addDoc(collection(db, `trips/${activeTrip.id}/itinerary`), itemData);
  };
  
  const updateItineraryItem = async (itemId, updates) => {
    if (!activeTrip) return;
    await updateDoc(doc(db, `trips/${activeTrip.id}/itinerary`, itemId), updates);
  };

  const deleteItineraryItem = async (itemId) => {
    if (!activeTrip) return;
    await deleteDoc(doc(db, `trips/${activeTrip.id}/itinerary`, itemId));
  };

  const addExpense = async (expenseData) => {
    if (!activeTrip) return;
    await addDoc(collection(db, `trips/${activeTrip.id}/expenses`), expenseData);
  };

  return (
    <TripContext.Provider value={{
      trips,
      activeTrip,
      setActiveTrip,
      itinerary,
      expenses,
      loading,
      addTrip,
      addItineraryItem,
      updateItineraryItem,
      deleteItineraryItem,
      addExpense
    }}>
      {children}
    </TripContext.Provider>
  );
};
