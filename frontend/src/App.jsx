import { Routes, Route } from "react-router-dom";
import { getUser } from "./utils/auth";

import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AppLayout from "./layouts/AppLayout";

function App() {
  const user = getUser();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <AppLayout>
            <UserDashboard />
          </AppLayout>
        }
      />

      <Route
        path="/admin"
        element={
          user?.role === "admin" ? (
            <AppLayout>
              <AdminDashboard />
            </AppLayout>
          ) : (
            <Login />
          )
        }
      />
    </Routes>
  );
}

export default App;