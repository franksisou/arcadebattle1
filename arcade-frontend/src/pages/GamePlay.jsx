import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import Snake from "../components/games/Snake";
import Tetris from "../components/games/Tetris";

export default function GamePlay() {
  const { id } = useParams();
  const [juego, setJuego] = useState(null);
  const [puntaje, setPuntaje] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/juegos/${id}`);
        setJuego(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [id]);

  const finalizar = async () => {
    try {
      await api.post("/partidas", {
        juegoId: id,
        puntaje,
      });

      alert(`Partida registrada (puntaje: ${puntaje})`);
    } catch (err) {
      console.error(err);
      alert("Error registrando partida");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-4 text-white">
        {juego?.nombre || "Cargando juego..."}
      </h1>
      <div style={{ background: 'var(--card)' }} className="text-white rounded shadow p-6 border border-gray-800">
        <p className="mb-4 text-gray-300">{juego?.descripcion}</p>

        {/* If the juego name contains 'snake' or 'tetris', render the proper component */}
        {juego && juego.nombre && juego.nombre.toLowerCase().includes('snake') ? (
          <Snake juegoId={juego.id} />
        ) : juego && juego.nombre && juego.nombre.toLowerCase().includes('tetris') ? (
          <Tetris juegoId={juego.id} />
        ) : (
          <>
            <div className="h-64 bg-gray-900 flex items-center justify-center mb-4 rounded">
              <div className="text-center">
                <p className="text-gray-400">Aquí irá el minijuego real</p>
                <p className="text-xs text-gray-500">Canvas / Phaser / HTML5</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="number"
                className="border border-gray-700 p-2 rounded w-28 text-white"
                style={{ background: 'var(--bg)' }}
                value={puntaje}
                onChange={(e) => setPuntaje(Number(e.target.value))}
              />

              <button
                onClick={finalizar}
                className="px-4 py-2 rounded"
                style={{ background: 'var(--primary)', color: '#fff' }}
              >
                Registrar partida
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
