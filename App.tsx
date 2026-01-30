
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { HUD } from './components/HUD';
import { Controls } from './components/Controls';
import { StartScreen } from './components/StartScreen';
import { GameOverScreen } from './components/GameOverScreen';
import { GameState, RaceSummary } from './types';
import { getRaceAnalysis } from './services/geminiService';

const INITIAL_STATE: GameState = {
  status: 'START',
  score: 0,
  distance: 0,
  speed: 0,
  maxSpeed: 0,
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [summary, setSummary] = useState<RaceSummary | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const topSpeedRef = useRef(0);

  const startGame = () => {
    setGameState({ ...INITIAL_STATE, status: 'PLAYING' });
    setSummary(null);
    topSpeedRef.current = 0;
  };

  const handleGameOver = useCallback(async (finalScore: number, finalDistance: number) => {
    setGameState(prev => ({ ...prev, status: 'GAMEOVER', score: finalScore, distance: finalDistance }));
    setIsAnalyzing(true);
    const analysis = await getRaceAnalysis(finalScore, finalDistance, topSpeedRef.current);
    setSummary(analysis);
    setIsAnalyzing(false);
  }, []);

  const updateStats = useCallback((speed: number, distance: number) => {
    if (speed > topSpeedRef.current) topSpeedRef.current = speed;
    setGameState(prev => ({
      ...prev,
      speed,
      distance,
      score: Math.floor(distance * 10) // Score formula: Distance * 10
    }));
  }, []);

  return (
    <div className="relative w-full h-screen bg-neutral-950 overflow-hidden flex flex-col items-center justify-center">
      {gameState.status === 'START' && <StartScreen onStart={startGame} />}
      
      {gameState.status === 'PLAYING' && (
        <>
          <GameCanvas 
            onGameOver={handleGameOver} 
            onUpdateStats={updateStats}
          />
          <HUD 
            speed={gameState.speed} 
            score={gameState.score} 
            distance={gameState.distance}
          />
          <Controls />
        </>
      )}

      {gameState.status === 'GAMEOVER' && (
        <GameOverScreen 
          score={gameState.score} 
          distance={gameState.distance}
          topSpeed={topSpeedRef.current}
          summary={summary}
          isAnalyzing={isAnalyzing}
          onRestart={startGame} 
        />
      )}
    </div>
  );
};

export default App;
