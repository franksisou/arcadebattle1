import { useEffect, useRef, useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api/axios';

// Minimal Tetris implementation: single canvas, falling tetrominoes, line clear scoring
export default function Tetris({ juegoId }) {
  const { token, isGuest } = useContext(AuthContext);
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // board config
  const COLS = 10;
  const ROWS = 20;
  const BLOCK = 24; // px

  const SHAPES = {
    I: [[1,1,1,1]],
    O: [[1,1],[1,1]],
    T: [[0,1,0],[1,1,1]],
    S: [[0,1,1],[1,1,0]],
    Z: [[1,1,0],[0,1,1]],
    J: [[1,0,0],[1,1,1]],
    L: [[0,0,1],[1,1,1]]
  };
  const COLORS = { I: '#06b6d4', O: '#f59e0b', T: '#8b5cf6', S: '#10b981', Z: '#ef4444', J: '#3b82f6', L: '#f97316' };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = COLS * BLOCK;
    canvas.height = ROWS * BLOCK;

    let board = Array.from({ length: ROWS }, () => Array(COLS).fill(0));

    function drawCell(x,y,color){
      ctx.fillStyle = color || '#0f172a';
      ctx.fillRect(x*BLOCK, y*BLOCK, BLOCK-1, BLOCK-1);
    }

    function drawBoard(){
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      for(let r=0;r<ROWS;r++){
        for(let c=0;c<COLS;c++){
          if(board[r][c]) drawCell(c,r,board[r][c]);
        }
      }
    }

    function randShape(){
      const keys = Object.keys(SHAPES);
      const k = keys[Math.floor(Math.random()*keys.length)];
      const shape = SHAPES[k].map(row => row.slice());
      return { kind:k, shape, x: Math.floor((COLS - shape[0].length)/2), y: 0 };
    }

    function rotate(shape){
      const h = shape.length, w = shape[0].length;
      const out = Array.from({length: w}, ()=>Array(h).fill(0));
      for(let r=0;r<h;r++) for(let c=0;c<w;c++) out[c][h-1-r] = shape[r][c];
      return out;
    }

    function collides(piece, nx, ny, rotShape){
      const s = rotShape || piece.shape;
      for(let r=0;r<s.length;r++) for(let c=0;c<s[r].length;c++){
        if(!s[r][c]) continue;
        const x = nx + c; const y = ny + r;
        if(x<0||x>=COLS||y>=ROWS) return true;
        if(y>=0 && board[y][x]) return true;
      }
      return false;
    }

    function mergePiece(piece){
      const s = piece.shape;
      for(let r=0;r<s.length;r++) for(let c=0;c<s[r].length;c++){
        if(!s[r][c]) continue;
        const x = piece.x + c, y = piece.y + r;
        if(y>=0) board[y][x] = COLORS[piece.kind];
      }
    }

    function clearLines(){
      let lines = 0;
      for(let r=ROWS-1;r>=0;r--){
        if(board[r].every(cell=>cell)){
          board.splice(r,1);
          board.unshift(Array(COLS).fill(0));
          lines++;
          r++; // re-check same row index after splice
        }
      }
      if(lines>0){
        const gained = 100 * lines * lines;
        setScore(prev=>prev + gained);
      }
      return lines;
    }

    let current = randShape();
    let dropInterval = 600;
    let lastDrop = Date.now();
    let localScore = 0;

    function gameOverHandler(){
      setGameOver(true);
      // submit score if authenticated
      if(token && !isGuest) api.post('/partidas', { juegoId, puntaje: localScore }).catch(()=>{});
    }

    function step(){
      const now = Date.now();
      if(now - lastDrop > dropInterval){
        if(!collides(current, current.x, current.y+1)){
          current.y += 1;
        }else{
          if(current.y<=0){
            gameOverHandler();
            clearInterval(intervalRef.current);
            return;
          }
          mergePiece(current);
          const lines = clearLines();
          if(lines>0) localScore += 100*lines*lines;
          current = randShape();
        }
        lastDrop = now;
      }
      drawBoard();
      const s = current.shape;
      for(let r=0;r<s.length;r++) for(let c=0;c<s[r].length;c++){
        if(s[r][c]) drawCell(current.x + c, current.y + r, COLORS[current.kind]);
      }
    }

    function onKey(e){
      if(gameOver) return;
      if(e.key === 'ArrowLeft'){ if(!collides(current, current.x-1, current.y)) current.x -=1; }
      if(e.key === 'ArrowRight'){ if(!collides(current, current.x+1, current.y)) current.x +=1; }
      if(e.key === 'ArrowDown'){ if(!collides(current, current.x, current.y+1)) current.y +=1; }
      if(e.key === 'ArrowUp'){ const r = rotate(current.shape); if(!collides(current, current.x, current.y, r)) current.shape = r; }
    }

    window.addEventListener('keydown', onKey);
    intervalRef.current = setInterval(step, 40);

    drawBoard();

    return () => {
      window.removeEventListener('keydown', onKey);
      clearInterval(intervalRef.current);
    };
  }, [juegoId, token, isGuest]);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div className="text-white">Puntaje: <strong>{score}</strong></div>
        <div className="text-gray-300 text-sm">Flechas para mover, ↑ rotar</div>
      </div>
      <canvas ref={canvasRef} className="bg-gray-900 rounded" style={{ width: COLS*BLOCK, height: ROWS*BLOCK }} />
      {gameOver && (
        <div className="mt-3 text-red-400">Game Over — {isGuest ? 'modo Invitado: puntaje no guardado' : 'puntaje enviado'}</div>
      )}
    </div>
  );
}
