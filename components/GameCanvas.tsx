
import React, { useRef, useEffect } from 'react';
import { Obstacle } from '../types';

interface GameCanvasProps {
  onGameOver: (score: number, distance: number) => void;
  onUpdateStats: (speed: number, distance: number) => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ onGameOver, onUpdateStats }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);
  
  const keys = useRef<{ [key: string]: boolean }>({});
  
  const car = useRef({
    x: 0,
    y: 0,
    width: 40,
    height: 80,
    speed: 0,
    acceleration: 0.25,
    deceleration: 0.15,
    friction: 0.05,
    maxSpeed: 220,
    steering: 6.5,
  });

  const obstacles = useRef<Obstacle[]>([]);
  const distance = useRef(0);
  const offset = useRef(0);
  const lastTime = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { keys.current[e.code] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { keys.current[e.code] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const spawnObstacle = (canvasWidth: number) => {
    // 5-lane system: 26%, 38%, 50%, 62%, 74%
    // Adding 50% ensures there is no safe "middle line"
    const lanes = [
      canvasWidth * 0.26, 
      canvasWidth * 0.38, 
      canvasWidth * 0.5, 
      canvasWidth * 0.62, 
      canvasWidth * 0.74
    ];
    const laneX = lanes[Math.floor(Math.random() * lanes.length)] - 20; // -20 to center the 40px obstacle
    const id = Date.now() + Math.random();
    
    // Check if lane is occupied nearby to prevent overlapping spawns
    const tooClose = obstacles.current.some(o => Math.abs(o.x - laneX) < 10 && o.y < 400);
    if (tooClose) return;

    const colors = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
    obstacles.current.push({
      id,
      x: laneX,
      y: -120,
      width: 40,
      height: 84,
      speed: 1.5 + Math.random() * 4,
      type: 'CAR',
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  };

  const update = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!lastTime.current) lastTime.current = time;
    lastTime.current = time;

    const isAccelerating = keys.current['ArrowUp'] || keys.current['KeyW'];
    const isBraking = keys.current['ArrowDown'] || keys.current['KeyS'];
    const isLeft = keys.current['ArrowLeft'] || keys.current['KeyA'];
    const isRight = keys.current['ArrowRight'] || keys.current['KeyD'];

    if (isAccelerating) {
      car.current.speed += car.current.acceleration;
    } else if (isBraking) {
      car.current.speed -= car.current.deceleration * 4;
    } else {
      car.current.speed -= car.current.friction;
    }

    car.current.speed = Math.max(0, Math.min(car.current.speed, car.current.maxSpeed));

    const steeringMultiplier = (car.current.speed / 140) + 0.6;
    if (isLeft) car.current.x -= car.current.steering * steeringMultiplier;
    if (isRight) car.current.x += car.current.steering * steeringMultiplier;

    const roadLeft = canvas.width * 0.2;
    const roadRight = canvas.width * 0.8 - car.current.width;
    car.current.x = Math.max(roadLeft, Math.min(car.current.x, roadRight));

    distance.current += car.current.speed * 0.01;
    offset.current = (offset.current + car.current.speed) % 200;

    // Difficulty scaling based on speed
    const spawnChance = 0.03 + (car.current.speed / 1200);
    if (Math.random() < spawnChance) spawnObstacle(canvas.width);
    
    obstacles.current.forEach(obs => {
      obs.y += (car.current.speed / 10) + obs.speed;
    });

    // Precise Collision Detection
    const collision = obstacles.current.some(obs => {
      const padding = 6;
      return (
        car.current.x < obs.x + obs.width - padding &&
        car.current.x + car.current.width > obs.x + padding &&
        car.current.y < obs.y + obs.height - padding &&
        car.current.y + car.current.height > obs.y + padding
      );
    });

    if (collision) {
      cancelAnimationFrame(requestRef.current!);
      onGameOver(Math.floor(distance.current * 10), distance.current);
      return;
    }

    obstacles.current = obstacles.current.filter(obs => obs.y < canvas.height + 150);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Background shoulders
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Main Road
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(canvas.width * 0.2, 0, canvas.width * 0.6, canvas.height);

    // Lane markers for 5-lane system
    ctx.strokeStyle = '#1a1a1a';
    ctx.setLineDash([50, 60]);
    ctx.lineDashOffset = -offset.current;
    ctx.lineWidth = 3;
    [0.32, 0.44, 0.56, 0.68].forEach(l => {
      ctx.beginPath();
      ctx.moveTo(canvas.width * l, 0); ctx.lineTo(canvas.width * l, canvas.height);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Neon Track Borders
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 6;
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#06b6d4';
    ctx.beginPath(); ctx.moveTo(canvas.width * 0.2, 0); ctx.lineTo(canvas.width * 0.2, canvas.height); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(canvas.width * 0.8, 0); ctx.lineTo(canvas.width * 0.8, canvas.height); ctx.stroke();
    ctx.shadowBlur = 0;

    // Drawing Obstacles
    obstacles.current.forEach(obs => {
      ctx.fillStyle = obs.color;
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
      // Windshield
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(obs.x + 3, obs.y + 10, obs.width - 6, 18);
    });

    // Drawing Player Car
    ctx.shadowBlur = 25;
    ctx.shadowColor = '#22d3ee';
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(car.current.x, car.current.y, car.current.width, car.current.height);
    // Player windshield
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(car.current.x + 3, car.current.y + 10, car.current.width - 6, 22);

    onUpdateStats(car.current.speed, distance.current);
    requestRef.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      car.current.x = canvas.width / 2 - car.current.width / 2;
      car.current.y = canvas.height * 0.78;
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    requestRef.current = requestAnimationFrame(update);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(requestRef.current!);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 bg-black" />;
};
