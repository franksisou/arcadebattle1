import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/");
    } catch (error) {
      setErr(error.response?.data?.message || "Error al iniciar sesión");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16">
      <div style={{ background: 'var(--card)' }} className="text-white p-6 rounded-lg shadow-md border border-gray-800">
        <h2 className="text-2xl font-bold mb-4">Iniciar sesión</h2>

        {err && <p className="text-red-400 mb-3">{err}</p>}

        <form onSubmit={submit} className="space-y-3">
          <input
            className="w-full border border-gray-700 p-2 rounded text-white"
            placeholder="Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ background: 'var(--bg)' }}
          />

          <input
            type="password"
            className="w-full border border-gray-700 p-2 rounded text-white"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ background: 'var(--bg)' }}
          />

          <button className="w-full primary">
            Entrar
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-300">
          ¿No tienes cuenta? <Link className="text-yellow-400" to="/register">Regístrate</Link>
        </p>
      </div>
    </div>
  );
}
