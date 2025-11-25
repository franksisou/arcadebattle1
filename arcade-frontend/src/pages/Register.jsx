import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    nombre: "",
    nickname: "",
    pais: "",
  });

  const [err, setErr] = useState(null);

  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate("/");
    } catch (error) {
      setErr(error.response?.data?.message || "Error al registrar");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16">
      <div style={{ background: 'var(--card)' }} className="text-white p-6 rounded-lg shadow-md border border-gray-800">
        <h2 className="text-2xl font-bold mb-4">Crear cuenta</h2>

        {err && <p className="text-red-400 mb-3">{err}</p>}

        <form onSubmit={submit} className="space-y-3">
          <input
            name="email"
            className="w-full border border-gray-700 p-2 rounded text-white"
            placeholder="Correo"
            onChange={update}
            style={{ background: 'var(--bg)' }}
          />

          <input
            name="password"
            type="password"
            className="w-full border border-gray-700 p-2 rounded text-white"
            placeholder="Contraseña"
            onChange={update}
            style={{ background: 'var(--bg)' }}
          />

          <input
            name="nombre"
            className="w-full border border-gray-700 p-2 rounded text-white"
            placeholder="Nombre"
            onChange={update}
            style={{ background: 'var(--bg)' }}
          />

          <input
            name="nickname"
            className="w-full border border-gray-700 p-2 rounded text-white"
            placeholder="Nickname"
            onChange={update}
            style={{ background: 'var(--bg)' }}
          />

          <input
            name="pais"
            className="w-full border border-gray-700 p-2 rounded text-white"
            placeholder="País"
            onChange={update}
            style={{ background: 'var(--bg)' }}
          />

          <button className="w-full primary">
            Registrarme
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-300">
          ¿Ya tienes cuenta? <Link className="text-yellow-400" to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}
