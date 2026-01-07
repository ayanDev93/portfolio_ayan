"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  onExit: () => void;
}

type Pipe = {
  x: number;
  gapY: number;
  scored: boolean;
};

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 500;
const BIRD_X = 120;
const BIRD_RADIUS = 14;
const PIPE_WIDTH = 50;
const GAP_SIZE = 160;

function randomGap(height: number) {
  return Math.floor(Math.random() * (height - 240)) + 120;
}

export default function FlappyBird({ onExit }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationId = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  // Game refs (imperative, NOT React state)
  const birdY = useRef(CANVAS_HEIGHT / 2);
  const velocity = useRef(0);
  const pipes = useRef<Pipe[]>([]);
  const frame = useRef(0);
  const running = useRef(true);
  const paused = useRef(false);
  const pipeSpeed = useRef(3);

  // UI state only
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    if (typeof window === "undefined") return 0;
    const saved = localStorage.getItem("flappyHighScore");
    return saved ? Number(saved) : 0;
  });

  const [gameOver, setGameOver] = useState(false);
  const [muted, setMuted] = useState(false);

  // Sounds
  const scoreSound = useRef<HTMLAudioElement | null>(null);
  const hitSound = useRef<HTMLAudioElement | null>(null);

  const gravity = 0.6;
  const jumpForce = -9;

  // ---------- GAME CONTROL ----------
  function jump() {
    if (!gameOver && !paused.current) {
      velocity.current = jumpForce;
    }
  }

  function resetGame() {
    birdY.current = CANVAS_HEIGHT / 2;
    velocity.current = 0;
    pipes.current = [];
    frame.current = 0;
    pipeSpeed.current = 3;
    running.current = true;
    paused.current = false;
    setScore(0);
    setGameOver(false);
    loop();
  }

  function togglePause() {
    if (gameOver) return;

    pausedRef.current = !pausedRef.current;
    setIsPaused(pausedRef.current);

    if (!pausedRef.current) {
      loop(); // resume game loop
    }
  }

  // ---------- MAIN LOOP ----------
  function loop() {
    if (!running.current || pausedRef.current) return;

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Bird physics
    velocity.current += gravity;
    birdY.current += velocity.current;

    // Draw bird
    ctx.fillStyle = "yellow";
    ctx.beginPath();
    ctx.arc(BIRD_X, birdY.current, BIRD_RADIUS, 0, Math.PI * 2);
    ctx.fill();

    // Create pipes
    if (frame.current % 120 === 0) {
      pipes.current.push({
        x: canvas.width,
        gapY: randomGap(canvas.height),
        scored: false,
      });
    }

    // Pipes logic
    pipes.current.forEach((pipe, i) => {
      pipe.x -= pipeSpeed.current;

      ctx.fillStyle = "#22c55e";
      ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.gapY - GAP_SIZE / 2);
      ctx.fillRect(pipe.x, pipe.gapY + GAP_SIZE / 2, PIPE_WIDTH, canvas.height);

      // Collision
      const hit =
        BIRD_X + BIRD_RADIUS > pipe.x &&
        BIRD_X - BIRD_RADIUS < pipe.x + PIPE_WIDTH &&
        (birdY.current - BIRD_RADIUS < pipe.gapY - GAP_SIZE / 2 ||
          birdY.current + BIRD_RADIUS > pipe.gapY + GAP_SIZE / 2);

      if (hit) {
        running.current = false;
        setGameOver(true);
        if (!muted) {
          hitSound.current?.play().catch(() => {});
        }
        return;
      }

      // Score
      if (!pipe.scored && pipe.x + PIPE_WIDTH < BIRD_X) {
        pipe.scored = true;
        setScore((s) => {
          const newScore = s + 1;

          // Difficulty scaling
          if (newScore % 5 === 0) {
            pipeSpeed.current += 0.4;
          }

          // High score
          setHighScore((prev) => {
            if (newScore > prev) {
              localStorage.setItem("flappyHighScore", String(newScore));
              return newScore;
            }
            return prev;
          });

          if (!muted) {
            scoreSound.current?.play().catch(() => {});
          }
          return newScore;
        });
      }

      if (pipe.x < -PIPE_WIDTH) {
        pipes.current.splice(i, 1);
      }
    });

    // Ground / ceiling
    if (birdY.current < 0 || birdY.current > canvas.height) {
      running.current = false;
      setGameOver(true);

      if (!muted) {
        hitSound.current?.play().catch(() => {});
      }
      return;
    }

    frame.current++;
    animationId.current = requestAnimationFrame(loop);
  }

  // ---------- EFFECT ----------
  useEffect(() => {
    scoreSound.current = new Audio();
    scoreSound.current.src = "/sounds/score.wav";
    scoreSound.current.load();

    hitSound.current = new Audio();
    hitSound.current.src = "/sounds/hit.wav";
    hitSound.current.load();

    loop();

    function keyHandler(e: KeyboardEvent) {
      if (e.code === "Space" || e.code === "Enter") jump();
      if (e.code === "Escape") onExit();
      if (e.code === "KeyP") togglePause();
    }

    window.addEventListener("keydown", keyHandler);
    window.addEventListener("click", jump);

    return () => {
      window.removeEventListener("keydown", keyHandler);
      window.removeEventListener("click", jump);
      if (animationId.current !== null) {
        cancelAnimationFrame(animationId.current);
      }
    };
  }, [onExit, muted]);

  // ---------- UI ----------
  return (
    <div className="text-center text-white">
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className="bg-sky-400 rounded-xl mx-auto"
      />

      <div className="mt-4 flex justify-center gap-6 text-lg">
        <span>
          Score: <b>{score}</b>
        </span>
        <span>
          High: <b>{highScore}</b>
        </span>
      </div>

      <div className="mt-4 flex justify-center gap-4 text-sm">
        <button
          onClick={() => setMuted((m) => !m)}
          className="px-3 py-1 bg-black/70 rounded"
        >
          {muted ? "Unmute" : "Mute"}
        </button>

        <button onClick={togglePause} className="px-3 py-1 bg-black/70 rounded">
          {isPaused ? "Resume (P)" : "Pause (P)"}
        </button>
      </div>

      {gameOver && (
        <div className="mt-6 flex gap-4 justify-center">
          <button
            onClick={resetGame}
            className="px-5 py-2 bg-indigo-600 rounded-lg font-semibold"
          >
            Retry
          </button>
          <button
            onClick={onExit}
            className="px-5 py-2 bg-red-600 rounded-lg font-semibold"
          >
            Exit
          </button>
        </div>
      )}
    </div>
  );
}
