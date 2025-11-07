
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { marked } from 'marked';
import { Temperament, Scores, Answer } from './types';
import { QUIZ_QUESTIONS, TEMPERAMENT_DATA } from './constants';
import ResultsBars from './components/ResultsBars';
import SocialShareCard from './components/SocialShareCard';
import { generateImage, getDeeperAnalysis } from './services/geminiService';

type GameState = 'welcome' | 'quiz' | 'results';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Scores>({
    [Temperament.Choleric]: 0,
    [Temperament.Sanguine]: 0,
    [Temperament.Melancholic]: 0,
    [Temperament.Phlegmatic]: 0,
  });

  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>({});
  const [analysis, setAnalysis] = useState<string>('');
  const [isImagesLoading, setIsImagesLoading] = useState(false);
  const [isAnalysisLoading, setIsAnalysisLoading] = useState(false);

  const handleStartQuiz = useCallback(() => {
    setCurrentQuestionIndex(0);
    setScores({
      [Temperament.Choleric]: 0,
      [Temperament.Sanguine]: 0,
      [Temperament.Melancholic]: 0,
      [Temperament.Phlegmatic]: 0,
    });
    setGameState('quiz');
  }, []);

  const handleAnswer = (answer: Answer) => {
    setScores(prev => ({ ...prev, [answer.temperament]: prev[answer.temperament] + 1 }));
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setGameState('results');
    }
  };
  
  const sortedTemperaments = useMemo(() => {
    return (Object.entries(scores) as [Temperament, number][]).sort((a, b) => b[1] - a[1]);
  }, [scores]);

  const dominantTemperament = sortedTemperaments[0]?.[0];
  const secondaryTemperament = sortedTemperaments[1]?.[0];

  useEffect(() => {
    const generateAllImages = async () => {
      if (Object.keys(generatedImages).length > 0) return;

      setIsImagesLoading(true);
      const imagePromises = Object.values(TEMPERAMENT_DATA).map(t => generateImage(t.imagePrompt));
      const resolvedImages = await Promise.all(imagePromises);
      const newImages: Record<string, string> = {};
      Object.values(TEMPERAMENT_DATA).forEach((temperamentInfo, index) => {
          newImages[temperamentInfo.name] = resolvedImages[index];
      });
      setGeneratedImages(newImages);
      setIsImagesLoading(false);
    };
    generateAllImages();
  }, []);

  const fetchAnalysis = useCallback(async () => {
    if (!dominantTemperament || !secondaryTemperament) return;
    setIsAnalysisLoading(true);
    const result = await getDeeperAnalysis(dominantTemperament, secondaryTemperament);
    setAnalysis(result);
    setIsAnalysisLoading(false);
    // FIX: Corrected typo from secondaryTewmperament to secondaryTemperament
  }, [dominantTemperament, secondaryTemperament]);

  const renderWelcome = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <h1 className="text-5xl font-bold mb-4 text-yellow-400">Descubre Tu Temperamento</h1>
      <p className="max-w-2xl text-lg text-gray-300 mb-8">
        Realiza nuestro test de 20 preguntas para descubrir tu perfil temperamental. Identificarás tu temperamento dominante y complementario, obtendrás información sobre tus fortalezas y debilidades, descubriendo tu potencial único.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-12 w-full max-w-4xl">
        {Object.values(TEMPERAMENT_DATA).map((temperament) => (
          <div key={temperament.name} className="flex flex-col items-center">
            <div className={`w-32 h-32 md:w-40 md:h-40 rounded-full p-1 border-2 ${temperament.color.replace('bg-', 'border-')}`}>
              {isImagesLoading || !generatedImages[temperament.name] ? (
                <div className="w-full h-full rounded-full bg-gray-700 animate-pulse"></div>
              ) : (
                <img
                  src={generatedImages[temperament.name]}
                  alt={temperament.name}
                  className="w-full h-full rounded-full object-cover"
                />
              )}
            </div>
            <h3 className={`mt-4 text-lg font-semibold ${temperament.color.replace('bg-', 'text-')}`}>{temperament.name}</h3>
          </div>
        ))}
      </div>
      
      <button 
        onClick={handleStartQuiz} 
        className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
      >
        Comenzar el Test
      </button>
    </div>
  );

  const renderQuiz = () => {
    const question = QUIZ_QUESTIONS[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100;

    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-3xl">
          <div className="mb-4">
            <span className="text-sm font-semibold text-yellow-400">Pregunta {currentQuestionIndex + 1} de {QUIZ_QUESTIONS.length}</span>
            <div className="w-full bg-gray-700 rounded-full h-2.5 mt-1">
              <div className="bg-yellow-500 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">{question.question}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.answers.map((answer, index) => (
              <button 
                key={index}
                onClick={() => handleAnswer(answer)}
                className="bg-gray-800 text-left p-6 rounded-lg hover:bg-yellow-500 hover:text-gray-900 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <p className="text-lg">{answer.text}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  const renderResults = () => {
    if (!dominantTemperament || !secondaryTemperament) return <p>Calculando resultados...</p>;
    const dominantInfo = TEMPERAMENT_DATA[dominantTemperament];

    return (
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-2">Tus Resultados</h1>
          <p className="text-center text-gray-400 mb-8">Eres predominantemente...</p>

          <div className={`p-8 rounded-lg shadow-2xl ${dominantInfo.color} bg-opacity-30 border ${dominantInfo.color.replace('bg-', 'border-')} flex flex-col md:flex-row items-center gap-8`}>
            <div className="w-40 h-40 flex-shrink-0">
              {isImagesLoading || !generatedImages[dominantTemperament] ? (
                <div className="w-full h-full rounded-full bg-gray-700 animate-pulse flex items-center justify-center">
                  <span className="text-xs text-gray-400">Cargando...</span>
                </div>
              ) : (
                <img src={generatedImages[dominantTemperament]} alt={dominantInfo.name} className="w-full h-full rounded-full object-cover border-4 border-gray-600" />
              )}
            </div>
            <div>
              <h2 className={`text-5xl font-bold ${dominantInfo.color.replace('bg-', 'text-')}`}>{dominantInfo.name}</h2>
              <p className="mt-2 text-lg text-gray-200">{dominantInfo.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {dominantInfo.keywords.map(kw => <span key={kw} className={`text-xs ${dominantInfo.color} text-white px-3 py-1 rounded-full`}>{kw}</span>)}
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-lg shadow-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-center mb-6">Desglose de Tu Temperamento</h3>
            <ResultsBars 
              scores={scores} 
              dominantTemperament={dominantTemperament} 
              secondaryTemperament={secondaryTemperament}
            />
          </div>

          <div className="bg-gray-800 rounded-lg shadow-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-center mb-4">Análisis Profundo con Gemini</h3>
            {analysis ? (
               <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: marked(analysis) }}></div>
            ) : (
              <div className="text-center">
                <p className="mb-4 text-gray-300">Obtén un análisis personalizado de tu trayectoria profesional, oportunidades de crecimiento personal y estilo en las relaciones.</p>
                <button
                  onClick={fetchAnalysis}
                  disabled={isAnalysisLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full transition duration-300 disabled:bg-gray-600"
                >
                  {isAnalysisLoading ? 'Generando...' : 'Pedir Análisis a Gemini'}
                </button>
              </div>
            )}
          </div>

          <SocialShareCard 
            temperamentInfo={dominantInfo}
            imageUrl={isImagesLoading ? null : generatedImages[dominantTemperament]}
          />

          <div className="text-center mt-12">
            <button
              onClick={handleStartQuiz}
              className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300"
            >
              Hacer el Test de Nuevo
            </button>
          </div>
        </div>
      </div>
    );
  };

  switch (gameState) {
    case 'quiz':
      return renderQuiz();
    case 'results':
      return renderResults();
    case 'welcome':
    default:
      return renderWelcome();
  }
};

export default App;