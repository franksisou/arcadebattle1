import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Profile() {
  const [perfil, setPerfil] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/usuarios/perfil");
        setPerfil(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  if (!perfil)
    return (
      <div className="max-w-4xl mx-auto p-4 text-white">
        Cargando perfil...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-4 text-white">Mi Perfil</h1>

      <div style={{ background: 'var(--card)' }} className="text-white rounded shadow p-6 border border-gray-800">
        <p><strong>Nombre:</strong> {perfil.nombre}</p>
        <p><strong>Email:</strong> {perfil.email}</p>
        <p><strong>País:</strong> {perfil.pais || "No especificado"}</p>

        <h3 className="mt-4 font-semibold">Perfil de juego</h3>
        <p><strong>Nickname:</strong> {perfil.perfil?.nickname}</p>
        <p><strong>Nivel:</strong> {perfil.perfil?.nivel}</p>

        <h3 className="mt-4 font-semibold">Estadísticas</h3>
        <p>Partidas totales: {perfil.estadistica?.partidasTotales ?? 0}</p>
        <p>Juegos jugados: {perfil.estadistica?.juegosJugados ?? 0}</p>
      </div>
    </div>
  );
}
