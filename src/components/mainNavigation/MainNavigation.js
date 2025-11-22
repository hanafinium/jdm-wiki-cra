import React, { useContext } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig.js";
import { UserContext } from "../../context/UserContext.js";

function MainNavigation() {
  const user = useContext(UserContext);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <nav className="main-navigation" style={{
      backgroundColor: "var(--color-bg)",
      borderBottom: "1px solid var(--color-border)",
      padding: "1rem 0"
    }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>
          <a href="/" style={{ color: "var(--color-text-primary)", textDecoration: "none", fontFamily: "var(--font-serif)", fontWeight: "700" }}>
            JDM Wiki
          </a>
        </h1>

        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          {/* Placeholder for future nav items */}
          {user ? (
            <button onClick={handleLogout} className="btn btn-secondary" style={{ fontSize: "0.9rem" }}>Logout</button>
          ) : (
            <a href="/signin" style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem" }}>Login</a>
          )}
        </div>
      </div>
    </nav>
  );
}

export default MainNavigation;
