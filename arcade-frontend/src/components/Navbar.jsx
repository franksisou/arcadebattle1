import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout, loginAsGuest } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate('/');
  }

  return (
    <nav style={{ background: 'var(--bg)' }} className="text-white px-6 py-3 shadow-sm fixed w-full top-0 z-50 border-b border-gray-800">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <div className="text-2xl">🎮</div>
          <div>
            <div className="text-lg font-semibold">Arcade Battle</div>
            <div className="text-xs text-gray-400">Juega. Compite. Gana.</div>
          </div>
        </Link>

        {/* LINKS */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6 text-base items-center">
            <Link to="/" className="hover:underline transition">Inicio</Link>
            <Link to="/ranking" className="hover:underline transition">Ranking</Link>
          </div>

          {!user ? (
            <div className="flex items-center gap-3">
              <button onClick={handleGuest} className="text-sm text-yellow-300 hover:text-yellow-400">Entrar como invitado</button>
              <Link to="/login" className="text-sm text-gray-300 hover:text-white">Login</Link>
              <Link to="/register" className="text-sm text-gray-300 hover:text-white">Register</Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/profile" className="text-sm text-gray-200 hover:text-white">{user.nombre || user.email}</Link>
              {user.guest || (user && user.nombre === 'Invitado') ? (
                <span className="text-xs bg-gray-800/60 text-yellow-300 px-2 py-1 rounded">Invitado</span>
              ) : null}
              <button onClick={handleLogout} className="text-sm text-gray-300 hover:text-white bg-gray-700 px-3 py-1 rounded">Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
