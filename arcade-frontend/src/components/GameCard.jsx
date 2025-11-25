import { Link } from "react-router-dom";

export default function GameCard({ juego }) {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid rgba(255,255,255,0.04)' }} className="text-white rounded-xl shadow-md overflow-hidden hover:scale-[1.03] transition transform duration-200">

      {/* IMAGEN DEL JUEGO */}
      <img
        src={juego.imagen || "https://via.placeholder.com/400x250?text=Juego"}
        alt={juego.nombre}
        className="w-full h-48 object-cover"
      />

      {/* CONTENIDO */}
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2">{juego.nombre}</h3>
        <p className="text-gray-300 text-sm h-14 overflow-hidden">
          {juego.descripcion || "Juego arcade disponible para jugar."}
        </p>

        <Link
          to={`/game/${juego.id}`}
          className="mt-4 block text-center text-white py-2 rounded-lg font-semibold"
          style={{ backgroundColor: 'var(--primary)' }}
        >
          Jugar
        </Link>
      </div>
    </div>
  );
}
