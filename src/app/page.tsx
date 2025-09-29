'use client';

import { useState, useEffect } from 'react';
import { getRandomWord } from './data/words';

interface GameState {
  word: string;
  guessedLetters: string[];
  wrongGuesses: string[];
  attemptsLeft: number;
  gameStatus: 'playing' | 'won' | 'lost';
}

export default function JogoDaForca() {
  const [gameState, setGameState] = useState<GameState>({
    word: '',
    guessedLetters: [],
    wrongGuesses: [],
    attemptsLeft: 6,
    gameStatus: 'playing'
  });

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // Inicializar jogo
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const newWord = getRandomWord();
    setGameState({
      word: newWord,
      guessedLetters: [],
      wrongGuesses: [],
      attemptsLeft: 6,
      gameStatus: 'playing'
    });
  };

  const handleLetterClick = (letter: string) => {
    if (gameState.gameStatus !== 'playing') return;
    if (gameState.guessedLetters.includes(letter) || gameState.wrongGuesses.includes(letter)) return;

    const isCorrect = gameState.word.includes(letter);
    
    if (isCorrect) {
      setGameState(prev => ({
        ...prev,
        guessedLetters: [...prev.guessedLetters, letter]
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        wrongGuesses: [...prev.wrongGuesses, letter],
        attemptsLeft: prev.attemptsLeft - 1
      }));
    }
  };

  // Verificar vitória/derrota
  useEffect(() => {
    const allLettersGuessed = gameState.word.split('').every(letter => 
      gameState.guessedLetters.includes(letter)
    );
    
    if (allLettersGuessed && gameState.word) {
      setGameState(prev => ({ ...prev, gameStatus: 'won' }));
    } else if (gameState.attemptsLeft === 0) {
      setGameState(prev => ({ ...prev, gameStatus: 'lost' }));
    }
  }, [gameState.guessedLetters, gameState.attemptsLeft, gameState.word]);

  const displayWord = gameState.word.split('').map(letter => 
    gameState.guessedLetters.includes(letter) ? letter : '_'
  ).join(' ');

  const renderHangman = () => {
    const { attemptsLeft } = gameState;
    return (
      <div className="hangman-container">
        <svg width="200" height="250" className="mx-auto">
          {/* Base da forca */}
          <line x1="20" y1="230" x2="80" y2="230" stroke="#8B4513" strokeWidth="4" />
          <line x1="30" y1="230" x2="30" y2="20" stroke="#8B4513" strokeWidth="4" />
          <line x1="30" y1="20" x2="120" y2="20" stroke="#8B4513" strokeWidth="4" />
          <line x1="120" y1="20" x2="120" y2="40" stroke="#8B4513" strokeWidth="4" />
          
          {/* Cabeça */}
          {attemptsLeft < 6 && <circle cx="120" cy="50" r="10" stroke="#000" strokeWidth="2" fill="none" />}
          
          {/* Corpo */}
          {attemptsLeft < 5 && <line x1="120" y1="60" x2="120" y2="120" stroke="#000" strokeWidth="2" />}
          
          {/* Braço esquerdo */}
          {attemptsLeft < 4 && <line x1="120" y1="80" x2="100" y2="100" stroke="#000" strokeWidth="2" />}
          
          {/* Braço direito */}
          {attemptsLeft < 3 && <line x1="120" y1="80" x2="140" y2="100" stroke="#000" strokeWidth="2" />}
          
          {/* Perna esquerda */}
          {attemptsLeft < 2 && <line x1="120" y1="120" x2="100" y2="150" stroke="#000" strokeWidth="2" />}
          
          {/* Perna direita */}
          {attemptsLeft < 1 && <line x1="120" y1="120" x2="140" y2="150" stroke="#000" strokeWidth="2" />}
        </svg>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            🎯 Jogo da Forca
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Adivinhe a palavra antes que o boneco seja enforcado!
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Lado esquerdo - Forca e palavra */}
          <div className="space-y-6">
            {renderHangman()}
            
            <div className="text-center">
              <div className="text-3xl font-mono tracking-widest mb-4 text-gray-800 dark:text-white">
                {displayWord}
              </div>
              
              <div className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                Tentativas restantes: <span className="font-bold text-red-600">{gameState.attemptsLeft}</span>
              </div>
            </div>
          </div>

          {/* Lado direito - Teclado e status */}
          <div className="space-y-6">
            {/* Status do jogo */}
            {gameState.gameStatus === 'won' && (
              <div className="bg-green-100 dark:bg-green-900 border border-green-400 text-green-700 dark:text-green-300 px-4 py-3 rounded-lg text-center">
                <h2 className="text-2xl font-bold mb-2">🎉 Parabéns! Você venceu!</h2>
                <p>A palavra era: <span className="font-bold">{gameState.word}</span></p>
              </div>
            )}

            {gameState.gameStatus === 'lost' && (
              <div className="bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg text-center">
                <h2 className="text-2xl font-bold mb-2">💀 Game Over!</h2>
                <p>A palavra era: <span className="font-bold">{gameState.word}</span></p>
              </div>
            )}

            {/* Teclado virtual */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white text-center">
                Escolha uma letra:
              </h3>
              <div className="grid grid-cols-6 gap-2">
                {alphabet.map(letter => {
                  const isGuessed = gameState.guessedLetters.includes(letter);
                  const isWrong = gameState.wrongGuesses.includes(letter);
                  const isDisabled = gameState.gameStatus !== 'playing' || isGuessed || isWrong;
                  
                  return (
                    <button
                      key={letter}
                      onClick={() => handleLetterClick(letter)}
                      disabled={isDisabled}
                      className={`
                        p-2 text-sm font-bold rounded transition-all duration-200
                        ${isGuessed 
                          ? 'bg-green-500 text-white cursor-not-allowed' 
                          : isWrong 
                          ? 'bg-red-500 text-white cursor-not-allowed'
                          : isDisabled
                          ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'
                          : 'bg-blue-500 hover:bg-blue-600 text-white hover:scale-105 active:scale-95'
                        }
                      `}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Letras tentadas */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                Letras tentadas:
              </h3>
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Corretas: </span>
                  <span className="text-green-600 dark:text-green-400 font-bold">
                    {gameState.guessedLetters.length > 0 ? gameState.guessedLetters.join(', ') : 'Nenhuma'}
                  </span>
                </div>
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Incorretas: </span>
                  <span className="text-red-600 dark:text-red-400 font-bold">
                    {gameState.wrongGuesses.length > 0 ? gameState.wrongGuesses.join(', ') : 'Nenhuma'}
                  </span>
                </div>
              </div>
            </div>

            {/* Botão reiniciar */}
            <div className="text-center">
              <button
                onClick={startNewGame}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
              >
                🔄 Novo Jogo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
