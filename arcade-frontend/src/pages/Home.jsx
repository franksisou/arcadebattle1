import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import GameCard from "../components/GameCard";

export default function Home() {
  const [juegos, setJuegos] = useState([]);
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const [jRes, rRes] = await Promise.all([
          api.get("/juegos"),
          api.get("/ranking/global")
        ]);
        setJuegos(jRes.data || []);
        setRanking((rRes.data || []).slice(0, 5));
      } catch (err) {
        console.error("Error cargando datos", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    if (!query) return juegos;
    const q = query.toLowerCase();
    return juegos.filter((j) => (j.nombre || "").toLowerCase().includes(q));
  }, [juegos, query]);

  const featured = juegos.slice(0, 3);

  return (
    <div className="">
      {/* HERO */}
      <section style={{ background: 'linear-gradient(90deg, rgba(37,99,235,0.06), transparent)' }} className="rounded-lg p-8 mb-8 text-white">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-6">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-extrabold">Arcade Battle</h1>
            <p className="mt-3 text-gray-300 max-w-xl">Juega, compite y sube en el ranking global. Encuentra juegos retro y modernos listos para desafiar a tus amigos.</p>

            <div className="mt-6 flex gap-3">
              <Link to="/ranking" className="inline-block px-4 py-2 rounded-lg font-semibold" style={{ backgroundColor: 'var(--primary)', color: '#fff' }}>Ver Ranking</Link>
              <a href="#catalogo" className="inline-block border border-gray-600 px-4 py-2 rounded-lg text-gray-200">Explorar Juegos</a>
            </div>
          </div>

          <div className="w-full lg:w-1/3">
            <div style={{ background: 'var(--card)' }} className="p-4 rounded-md">
              <h4 className="text-lg font-semibold">Busqueda rápida</h4>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar juego por nombre..."
                className="mt-3 w-full p-2 rounded bg-gray-900 border border-gray-700 text-white"
              />
              <p className="mt-2 text-sm text-gray-400">{filtered.length} resultados</p>
            </div>
          </div>
        </div>
      </section>

      {/* LAYOUT: CATALOGO + SIDEBAR */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <main className="lg:col-span-2">
          <h2 id="catalogo" className="text-2xl font-bold text-white mb-4">Catálogo de Juegos</h2>

          {loading ? (
            <p className="text-gray-300">Cargando...</p>
          ) : filtered.length === 0 ? (
            <p className="text-gray-300">No hay juegos que coincidan con la búsqueda.</p>
          ) : (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2">
              {filtered.map((j) => (
                <GameCard key={j.id} juego={j} />
              ))}
            </div>
          )}
        </main>

        <aside className="lg:col-span-1">
          {/* Featured */}
          <div className="bg-gray-800 p-4 rounded-lg text-white mb-6">
            <h3 className="text-lg font-semibold mb-3">Destacados</h3>
            <div className="space-y-3">
              {featured.length === 0 && <p className="text-gray-300">Sin juegos destacados.</p>}
              {featured.map((f) => (
                <div key={f.id} className="flex items-center gap-3">
                  <img src={f.imagen || 'https://via.placeholder.com/80x60'} alt={f.nombre} className="w-20 h-14 object-cover rounded" />
                  <div>
                    <div className="font-semibold">{f.nombre}</div>
                    <div className="text-sm text-gray-400 truncate max-w-xs">{f.descripcion}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ranking preview */}
          <div className="bg-gray-800 p-4 rounded-lg text-white">
            <h3 className="text-lg font-semibold mb-3">Ranking Global (Top 5)</h3>
            {ranking.length === 0 ? (
              <p className="text-gray-400">Sin datos de ranking.</p>
            ) : (
              <ol className="space-y-2">
                {ranking.map((r, i) => (
                  <li key={r.id} className="flex items-center justify-between bg-gray-900/30 p-2 rounded">
                    <div>
                      <div className="font-medium">{r.usuario?.perfil?.nickname || r.usuario?.nombre || 'Jugador'}</div>
                      <div className="text-sm text-gray-400">{r.mejorPuntaje} pts</div>
                    </div>
                    <div className="text-sm text-gray-300">#{i + 1}</div>
                  </li>
                ))}
              </ol>
            )}
            <a href="/ranking" className="mt-4 inline-block text-center w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded">Ver ranking completo</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
