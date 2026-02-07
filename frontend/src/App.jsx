import AdminDashboard from "./components/AdminDashboard";
import GuestDashboard from "./components/GuestDashboard";

export default function App() {
  const role = localStorage.getItem("role") || "guest";
  return role === "admin" ? <AdminDashboard /> : <GuestDashboard />;
}
