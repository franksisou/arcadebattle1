import { useEffect, useRef, useState, useContext } from 'react';
import api from '../../api/axios';
import { AuthContext } from '../../context/AuthContext';

export default function Snake({ juegoId }) {
  const { token, isGuest } = useContext(AuthContext);
  const canvasRef = useRef(null);
  const snakeRef = useRef([]);
  const dirRef = useRef({ x: 0, y: 0 });
  const appleRef = useRef({ x: 0, y: 0 });
  const runningRef = useRef(false);
  const scoreRef = useRef(0);
  const intervalRef = useRef(null);

  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const GRID = 20; // logical grid size

  function submitScore(points) {
    if (!token || isGuest) return;
    api.post('/partidas', { juegoId, puntaje: points }).catch(() => {});
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getTileCounts() {
      const tileCountX = Math.max(6, Math.floor(canvas.width / (GRID * (window.devicePixelRatio || 1))));
      const tileCountY = Math.max(6, Math.floor(canvas.height / (GRID * (window.devicePixelRatio || 1))));
      return { tileCountX, tileCountY };
    }

    function placeApple(tileCountX, tileCountY) {
      let pos;
      do {
        pos = { x: Math.floor(Math.random() * tileCountX), y: Math.floor(Math.random() * tileCountY) };
      } while (snakeRef.current.some(s => s.x === pos.x && s.y === pos.y));
      appleRef.current = pos;
    }

    function reset() {
      resizeCanvas();
      const { tileCountX, tileCountY } = getTileCounts();
      snakeRef.current = [{ x: Math.floor(tileCountX / 2), y: Math.floor(tileCountY / 2) }];
      dirRef.current = { x: 0, y: 0 };
      scoreRef.current = 0;
      setScore(0);
      setGameOver(false);
      runningRef.current = false;
      placeApple(tileCountX, tileCountY);
      draw();
    }

    function draw() {
      const { tileCountX, tileCountY } = getTileCounts();

      // background
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // compute scaled cell size for drawing
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      const cellW = width / tileCountX;
      const cellH = height / tileCountY;

      // apple
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(appleRef.current.x * cellW, appleRef.current.y * cellH, cellW, cellH);

      // snake
      ctx.fillStyle = '#10b981';
      for (let i = 0; i < snakeRef.current.length; i++) {
        const s = snakeRef.current[i];
        ctx.fillRect(s.x * cellW + 1, s.y * cellH + 1, cellW - 2, cellH - 2);
      }
    }

    function finish() {
      runningRef.current = false;
      setGameOver(true);
      submitScore(scoreRef.current);
      clearInterval(intervalRef.current);
    }

    function step() {
      const { tileCountX, tileCountY } = getTileCounts();
      const head = { x: snakeRef.current[0].x + dirRef.current.x, y: snakeRef.current[0].y + dirRef.current.y };

      // collisions
      if (head.x < 0 || head.x >= tileCountX || head.y < 0 || head.y >= tileCountY) return finish();
      if (snakeRef.current.some(s => s.x === head.x && s.y === head.y)) return finish();

      snakeRef.current.unshift(head);

      // apple
      if (head.x === appleRef.current.x && head.y === appleRef.current.y) {
        scoreRef.current += 10;
        setScore(scoreRef.current);
        placeApple(tileCountX, tileCountY);
      } else {
        snakeRef.current.pop();
      }

      draw();
    }

    function onKey(e) {
      const k = e.key;
      if (k === 'ArrowUp' && dirRef.current.y === 0) { dirRef.current = { x: 0, y: -1 }; runningRef.current = true; }
      if (k === 'ArrowDown' && dirRef.current.y === 0) { dirRef.current = { x: 0, y: 1 }; runningRef.current = true; }
      if (k === 'ArrowLeft' && dirRef.current.x === 0) { dirRef.current = { x: -1, y: 0 }; runningRef.current = true; }
      if (k === 'ArrowRight' && dirRef.current.x === 0) { dirRef.current = { x: 1, y: 0 }; runningRef.current = true; }
      if (k === ' ' && gameOver) reset();
    }

    reset();
    window.addEventListener('keydown', onKey);

    intervalRef.current = setInterval(() => {
      if (runningRef.current) step();
    }, 120);

    const ro = new ResizeObserver(() => {
      resizeCanvas();
      draw();
    });
    ro.observe(canvas);

    return () => {
      window.removeEventListener('keydown', onKey);
      clearInterval(intervalRef.current);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [juegoId]);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div className="text-white">Puntaje: <strong>{score}</strong></div>
        <div className="text-gray-300 text-sm">Usa las flechas para mover. Presiona espacio para reiniciar cuando pierdas.</div>
      </div>
      <div style={{ width: '100%', height: 360 }}>
        <canvas ref={canvasRef} className="w-full rounded bg-gray-900" />
      </div>
      {gameOver && (
        <div className="mt-3 text-red-400">Game Over — {isGuest ? 'modo Invitado: puntaje no guardado' : 'puntaje enviado'}</div>
      )}
    </div>
  );
}
