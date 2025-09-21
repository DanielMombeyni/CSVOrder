import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCurrentToken } from "./store/authSlice";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import OrderList from "./components/Orders/OrderList";
import OrderCreate from "./components/Orders/OrderCreate";
import OrderDetail from "./components/Orders/OrderDetail";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const token = useSelector(selectCurrentToken);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route
            path="/login"
            element={!token ? <Login /> : <Navigate to="/orders" />}
          />
          <Route
            path="/register"
            element={!token ? <Register /> : <Navigate to="/orders" />}
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <OrderList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/create"
            element={
              <ProtectedRoute>
                <OrderCreate />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/:id"
            element={
              <ProtectedRoute>
                <OrderDetail />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/orders" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
