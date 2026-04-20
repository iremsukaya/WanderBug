import { useState } from "react";
import { auth, db } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // User authentication is executed via Firebase Auth service [cite: 36, 60]
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // User role data is retrieved from the Firestore 'users' collection [cite: 39, 62]
      const docRef = doc(db, "users", user.email);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const role = docSnap.data().role;
        if (role === "Admin") navigate("/admin");
        else if (role === "Staff" || role === "Trip Planner") navigate("/staff");
        else navigate("/user");
      } else {
        navigate("/user"); 
      }
    } catch (error) {
      alert("Authentication Failed: Please verify your credentials.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px", fontFamily: "Segoe UI" }}>
      <h2>WanderBug Access 🐞</h2>
      <p style={{ color: "#9a8c98", marginBottom: "20px" }}>Plan your next cute adventure</p>
      <form onSubmit={handleLogin} style={{ display: "inline-block", textAlign: "left", padding: "30px", border: "1px solid #e2e8f0", borderRadius: "16px", backgroundColor: "#ffffff", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)" }}>
        <div style={{ marginBottom: "15px" }}>
          <label>Institutional Email:</label>
          <input 
            type="email" 
            placeholder="email@example.com" 
            onChange={(e) => {
              e.target.setCustomValidity("");
              setEmail(e.target.value);
            }} 
            onInvalid={(e) => {
              if (e.target.validity.valueMissing) {
                e.target.setCustomValidity("Please fill out this field.");
              } else if (e.target.validity.typeMismatch) {
                e.target.setCustomValidity("Please include an '@' in the email address.");
              }
            }}
            required 
            style={{ display: "block", width: "100%", padding: "8px", marginTop: "5px" }} 
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Password:</label>
          <input 
            type="password" 
            placeholder="••••••" 
            onChange={(e) => {
              e.target.setCustomValidity("");
              setPassword(e.target.value);
            }} 
            onInvalid={(e) => e.target.setCustomValidity("Please fill out this field.")}
            required 
            style={{ display: "block", width: "100%", padding: "8px", marginTop: "5px" }} 
          />
        </div>
        <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#2563eb", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>Sign In</button>
      </form>
    </div>
  );
}