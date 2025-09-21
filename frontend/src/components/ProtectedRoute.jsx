import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { selectCurrentToken } from "../store/authSlice";

const ProtectedRoute = ({ children }) => {
  const token = useSelector(selectCurrentToken);

  return token ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
