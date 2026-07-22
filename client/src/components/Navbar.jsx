import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-ink text-canvas">
      <span className="font-display text-lg tracking-tight">Karnavati University</span>
      {user && (
        <div className="flex items-center gap-4 text-sm">
          <span className="opacity-80">
            {user.name} · <span className="capitalize">{user.role}</span>
          </span>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-md bg-canvas text-ink font-medium hover:opacity-90"
          >
            Log out
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
