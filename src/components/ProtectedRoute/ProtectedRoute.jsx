import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext.jsx";

function ProtectedRoute({ children }) {
    const { user, loading } = useContext(UserContext);

    if (loading) {
        return <div className="container" style={{ textAlign: "center", marginTop: "4rem" }}>Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/signin" replace />;
    }

    return children;
}

export default ProtectedRoute;
