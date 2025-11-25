import Snake from "../components/games/Snake";

export default function DemoPlay(){
  return (
    <div className="max-w-4xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-4 text-white">Demo: Snake</h1>
      <div className="bg-gray-800 text-white rounded shadow p-6">
        <p className="mb-4">Prueba el juego Snake en modo demo. Tu puntuación no requerirá login en este modo.</p>
        <Snake />
      </div>
    </div>
  );
}
