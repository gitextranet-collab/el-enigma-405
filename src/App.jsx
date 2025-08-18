import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Trophy, RotateCcw, ArrowRight } from 'lucide-react'
import logo405 from '/upload/CapturadePantalla2025-08-18ala(s)14.08.10.png'
import images from './images.js'
import './App.css'

const LEVEL_NAMES = {
  1: 'Novato Curioso',
  2: 'Aficionado Inquieto',
  3: 'Experto Lomo Plateado',
}

const MIN_SCORE_TO_ADVANCE = 9;

function App() {
  const [gameState, setGameState] = useState('menu') // 'menu', 'playing', 'results', 'hallOfFame'
  const [currentLevel, setCurrentLevel] = useState(1)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [lastAnswer, setLastAnswer] = useState(null)
  const [currentQuestions, setCurrentQuestions] = useState([])
  const [hallOfFame, setHallOfFame] = useState(() => {
    const savedHallOfFame = localStorage.getItem('hallOfFame');
    return savedHallOfFame ? JSON.parse(savedHallOfFame) : [];
  });
  const [playerName, setPlayerName] = useState('');

  useEffect(() => {
    if (gameState === 'playing' && currentQuestions.length === 0) {
      loadNewQuestions();
    }
  }, [gameState, currentLevel]);

  const loadNewQuestions = () => {
    const availableImages = images[`level${currentLevel}`];
    if (!availableImages || availableImages.length < 10) {
      console.error(`No hay suficientes imágenes para el nivel ${currentLevel}`);
      // Fallback or error handling
      return;
    }

    // Shuffle images and select 10 unique ones
    const shuffled = [...availableImages].sort(() => 0.5 - Math.random());
    setCurrentQuestions(shuffled.slice(0, 10));
  };

  const startGame = () => {
    setCurrentLevel(1);
    setScore(0);
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setShowFeedback(false);
    setPlayerName('');
    loadNewQuestions();
    setGameState('playing');
  };

  const handleAnswer = (selectedAnswer) => {
    const currentQ = currentQuestions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQ.correctAnswer.toLowerCase();
    
    if (isCorrect) {
      setScore(score + 1);
    }

    const newAnswer = {
      questionId: currentQ.src,
      selected: selectedAnswer,
      correct: currentQ.correctAnswer.toLowerCase(),
      isCorrect,
      personName: currentQ.name // Add person's name
    };

    setAnswers([...answers, newAnswer]);
    setLastAnswer(newAnswer);
    setShowFeedback(true);

    setTimeout(() => {
      setShowFeedback(false);
      if (currentQuestionIndex < currentQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setGameState('results');
      }
    }, 1500);
  };

  const resetGame = () => {
    setGameState('menu');
    setCurrentLevel(1);
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswers([]);
    setShowFeedback(false);
    setPlayerName('');
  };

  const nextLevel = () => {
    if (currentLevel < 3) {
      setCurrentLevel(currentLevel + 1);
      setScore(0);
      setAnswers([]);
      setCurrentQuestionIndex(0);
      setShowFeedback(false);
      loadNewQuestions();
      setGameState('playing');
    } else {
      // Already at max level, maybe show a message or go to Hall of Fame
      setGameState('hallOfFame');
    }
  };

  const getScoreMessage = () => {
    const percentage = (score / 10) * 100;
    if (percentage >= 90) return "¡Excelente! Tienes un ojo muy entrenado";
    if (percentage >= 70) return "¡Muy bien! Buen trabajo";
    if (percentage >= 50) return "No está mal, pero puedes mejorar";
    return "Necesitas más práctica";
  };

  const canLevelUp = () => {
    return score >= MIN_SCORE_TO_ADVANCE && currentLevel < 3;
  };

  const handleSaveScore = () => {
    if (playerName.trim() === '') return;

    const newEntry = {
      name: playerName,
      score: score,
      level: LEVEL_NAMES[currentLevel],
      date: new Date().toLocaleString()
    };

    const updatedHallOfFame = [...hallOfFame, newEntry].sort((a, b) => b.score - a.score);
    setHallOfFame(updatedHallOfFame);
    localStorage.setItem('hallOfFame', JSON.stringify(updatedHallOfFame));
    setGameState('hallOfFame');
  };

  if (gameState === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <img src={logo405} alt="El Enigma 405 Logo" className="mx-auto mb-4 w-48" />
            <CardTitle className="text-3xl font-bold text-purple-600 mb-4">
              El Enigma 405
            </CardTitle>
            <p className="text-gray-600 mb-4">
              De los Creadores de "PercuDani" "Perdido en La Montaña" y "Moooombolo" Llega este fabuloso juego de habilidades.
            </p>
            <p className="text-gray-600">
              Observa las fotos y adivina el género de nacimiento de cada persona. 
              ¡Pon a prueba tu percepción!
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Cómo jugar:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Se mostrarán 10 fotos por partida</li>
                <li>• Selecciona "Hombre" o "Mujer"</li>
                <li>• Obtén puntos por respuestas correctas</li>
                <li>• Necesitas {MIN_SCORE_TO_ADVANCE} o más aciertos para avanzar de nivel</li>
              </ul>
            </div>
            <Badge variant="outline" className="text-lg px-4 py-2">
              Nivel 1 - {LEVEL_NAMES[1]}
            </Badge>
            <Button 
              onClick={startGame} 
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg"
            >
              Comenzar Juego
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameState === 'playing') {
    const currentQ = currentQuestions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <div className="flex justify-between items-center mb-4">
              <Badge variant="outline">Nivel {currentLevel} - {LEVEL_NAMES[currentLevel]}</Badge>
              <Badge variant="secondary">
                Pregunta {currentQuestionIndex + 1} de {currentQuestions.length}
              </Badge>
            </div>
            <Progress value={progress} className="mb-4" />
            <CardTitle className="text-center text-xl">
              ¿Cuál es el género de nacimiento de esta persona?
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="relative">
              <img 
                src={currentQ.src} 
                alt="Persona para identificar"
                className="w-full max-w-md mx-auto rounded-lg shadow-lg object-cover h-80"
                onError={(e) => {
                  console.log('Error loading image:', currentQ.src);
                  e.target.style.display = 'none';
                }}
              />
              {showFeedback && (
                <div className={`absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 rounded-lg`}>
                  <div className={`text-white text-2xl font-bold ${lastAnswer?.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {lastAnswer?.isCorrect ? 'CORRECTA' : '❌ Incorrecto'}
                    <div className="text-lg mt-2">
                      Respuesta: {currentQ.correctAnswer === 'Hombre' ? 'Hombre' : 'Mujer'}
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {!showFeedback && (
              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={() => handleAnswer('mujer')}
                  className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 text-lg"
                >
                  👩 Mujer
                </Button>
                <Button 
                  onClick={() => handleAnswer('hombre')}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 text-lg"
                >
                  👨 Hombre
                </Button>
              </div>
            )}

            <div className="text-sm text-gray-600">
              Puntuación actual: {score} / {currentQuestionIndex + (showFeedback ? 1 : 0)}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameState === 'results') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <Trophy className="w-16 h-16 mx-auto text-yellow-500 mb-4" />
            <CardTitle className="text-2xl font-bold">¡Juego Completado!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                {score} / 10
              </div>
              <div className="text-lg text-gray-600 mb-2">
                {((score / 10) * 100).toFixed(0)}% de aciertos
              </div>
              <div className="text-sm text-gray-500 mb-4">
                {getScoreMessage()}
              </div>
              <h4 className="font-semibold mb-2">Respuestas:</h4>
              <ul className="text-left space-y-1">
                {answers.map((ans, index) => (
                  <li key={index} className={`text-sm ${ans.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                    {ans.isCorrect ? '✅' : '❌'} {ans.personName || 'Persona sin nombre'} - Tu respuesta: {ans.selected}, Correcta: {ans.correct}
                  </li>
                ))}
              </ul>
            </div>

            {canLevelUp() ? (
              <Button 
                onClick={nextLevel}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                <ArrowRight className="w-4 h-4 mr-2" />
                Subir al Nivel {currentLevel + 1} - {LEVEL_NAMES[currentLevel + 1]}
              </Button>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-gray-600">Necesitas {MIN_SCORE_TO_ADVANCE} aciertos para avanzar al siguiente nivel.</p>
                <input
                  type="text"
                  placeholder="Tu nombre para el Salón de la Fama"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
                <Button 
                  onClick={handleSaveScore}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                  disabled={playerName.trim() === ''}
                >
                  Guardar en el Salón de la Fama
                </Button>
                <Button 
                  onClick={resetGame}
                  variant="outline"
                  className="w-full"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Jugar de Nuevo
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameState === 'hallOfFame') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">Salón de la Fama</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {hallOfFame.length === 0 ? (
              <p className="text-center text-gray-600">Sé el primero en entrar al Salón de la Fama!</p>
            ) : (
              <ul className="space-y-2">
                {hallOfFame.map((entry, index) => (
                  <li key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg shadow-sm">
                    <div>
                      <p className="font-semibold">{entry.name}</p>
                      <p className="text-sm text-gray-500">Nivel: {entry.level}</p>
                    </div>
                    <div className="text-lg font-bold text-purple-600">{entry.score} puntos</div>
                  </li>
                ))}
              </ul>
            )}
            <Button 
              onClick={resetGame}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Jugar de Nuevo
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}

export default App;


