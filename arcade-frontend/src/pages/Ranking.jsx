import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Ranking() {
  const [ranking, setRanking] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/ranking/global");
        setRanking(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-4 text-white">Ranking Global</h1>

      <div className="bg-gray-800 text-white rounded shadow p-4">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-300">
              <th className="pb-2">#</th>
              <th className="pb-2">Jugador</th>
              <th className="pb-2">Nickname</th>
              <th className="pb-2">Puntaje</th>
            </tr>
          </thead>

          <tbody>
            {ranking.map((r, i) => (
              <tr className="border-t border-gray-700" key={r.id}>
                <td className="py-2">{i + 1}</td>
                <td>{r.usuario?.nombre}</td>
                <td>{r.usuario?.perfil?.nickname}</td>
                <td>{r.mejorPuntaje}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
