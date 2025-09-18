import React, { useState } from 'react';
import { Book, Brain, Star, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { useOffline } from '../../contexts/OfflineContext';

interface Question {
  qId: string;
  text: string;
  options: Array<{ id: string; text: string }>;
  correctOptionId: string;
  explanation: string;
}

const sampleQuizzes = {
  Math: {
    easy: [
      {
        qId: '1',
        text: 'What is 8 + 5?',
        options: [
          { id: 'a', text: '12' },
          { id: 'b', text: '13' },
          { id: 'c', text: '14' },
          { id: 'd', text: '15' }
        ],
        correctOptionId: 'b',
        explanation: '8 + 5 = 13. This is basic addition: when we add 8 and 5, we get 13.'
      },
      {
        qId: '2',
        text: 'What is 15 - 7?',
        options: [
          { id: 'a', text: '6' },
          { id: 'b', text: '7' },
          { id: 'c', text: '8' },
          { id: 'd', text: '9' }
        ],
        correctOptionId: 'c',
        explanation: '15 - 7 = 8. In subtraction, we find the difference between two numbers.'
      },
      {
        qId: '3',
        text: 'What is 6 × 3?',
        options: [
          { id: 'a', text: '16' },
          { id: 'b', text: '17' },
          { id: 'c', text: '18' },
          { id: 'd', text: '19' }
        ],
        correctOptionId: 'c',
        explanation: '6 × 3 = 18. Multiplication is repeated addition: 6 + 6 + 6 = 18.'
      },
      {
        qId: '4',
        text: 'What is 20 ÷ 4?',
        options: [
          { id: 'a', text: '4' },
          { id: 'b', text: '5' },
          { id: 'c', text: '6' },
          { id: 'd', text: '7' }
        ],
        correctOptionId: 'b',
        explanation: '20 ÷ 4 = 5. Division tells us how many times one number goes into another.'
      },
      {
        qId: '5',
        text: 'What is 12 + 8?',
        options: [
          { id: 'a', text: '18' },
          { id: 'b', text: '19' },
          { id: 'c', text: '20' },
          { id: 'd', text: '21' }
        ],
        correctOptionId: 'c',
        explanation: '12 + 8 = 20. Adding these two numbers gives us 20.'
      }
    ],
    medium: [
      {
        qId: '1',
        text: 'What is 12 × 4?',
        options: [
          { id: 'a', text: '44' },
          { id: 'b', text: '46' },
          { id: 'c', text: '48' },
          { id: 'd', text: '50' }
        ],
        correctOptionId: 'c',
        explanation: '12 × 4 = 48. Multiplication is repeated addition: 12 + 12 + 12 + 12 = 48.'
      },
      {
        qId: '2',
        text: 'What is 144 ÷ 12?',
        options: [
          { id: 'a', text: '10' },
          { id: 'b', text: '11' },
          { id: 'c', text: '12' },
          { id: 'd', text: '13' }
        ],
        correctOptionId: 'c',
        explanation: '144 ÷ 12 = 12. We can verify: 12 × 12 = 144.'
      },
      {
        qId: '3',
        text: 'What is 25% of 80?',
        options: [
          { id: 'a', text: '15' },
          { id: 'b', text: '20' },
          { id: 'c', text: '25' },
          { id: 'd', text: '30' }
        ],
        correctOptionId: 'b',
        explanation: '25% of 80 = 0.25 × 80 = 20. To find 25%, divide by 4 or multiply by 0.25.'
      },
      {
        qId: '4',
        text: 'What is the square root of 64?',
        options: [
          { id: 'a', text: '6' },
          { id: 'b', text: '7' },
          { id: 'c', text: '8' },
          { id: 'd', text: '9' }
        ],
        correctOptionId: 'c',
        explanation: 'The square root of 64 is 8, because 8 × 8 = 64.'
      },
      {
        qId: '5',
        text: 'What is 7² (7 squared)?',
        options: [
          { id: 'a', text: '42' },
          { id: 'b', text: '47' },
          { id: 'c', text: '49' },
          { id: 'd', text: '51' }
        ],
        correctOptionId: 'c',
        explanation: '7² = 7 × 7 = 49. When we square a number, we multiply it by itself.'
      }
    ]
  },
  Science: {
    easy: [
      {
        qId: '1',
        text: 'What is the largest planet in our solar system?',
        options: [
          { id: 'a', text: 'Earth' },
          { id: 'b', text: 'Jupiter' },
          { id: 'c', text: 'Saturn' },
          { id: 'd', text: 'Mars' }
        ],
        correctOptionId: 'b',
        explanation: 'Jupiter is the largest planet in our solar system. It\'s a gas giant with a mass greater than all other planets combined.'
      },
      {
        qId: '2',
        text: 'What do plants need to make their own food?',
        options: [
          { id: 'a', text: 'Only water' },
          { id: 'b', text: 'Only sunlight' },
          { id: 'c', text: 'Sunlight, water, and carbon dioxide' },
          { id: 'd', text: 'Only soil' }
        ],
        correctOptionId: 'c',
        explanation: 'Plants need sunlight, water, and carbon dioxide for photosynthesis to make their own food (glucose).'
      },
      {
        qId: '3',
        text: 'How many bones are in an adult human body?',
        options: [
          { id: 'a', text: '106' },
          { id: 'b', text: '156' },
          { id: 'c', text: '206' },
          { id: 'd', text: '256' }
        ],
        correctOptionId: 'c',
        explanation: 'An adult human body has 206 bones. Babies are born with about 270 bones, but many fuse together as they grow.'
      },
      {
        qId: '4',
        text: 'What is the chemical symbol for water?',
        options: [
          { id: 'a', text: 'H2O' },
          { id: 'b', text: 'CO2' },
          { id: 'c', text: 'O2' },
          { id: 'd', text: 'NaCl' }
        ],
        correctOptionId: 'a',
        explanation: 'H2O is the chemical formula for water, meaning it contains 2 hydrogen atoms and 1 oxygen atom.'
      },
      {
        qId: '5',
        text: 'Which organ pumps blood throughout the body?',
        options: [
          { id: 'a', text: 'Brain' },
          { id: 'b', text: 'Lungs' },
          { id: 'c', text: 'Heart' },
          { id: 'd', text: 'Liver' }
        ],
        correctOptionId: 'c',
        explanation: 'The heart is a muscular organ that pumps blood throughout the body, delivering oxygen and nutrients to all cells.'
      }
    ]
  }
};

export function Learning() {
  const { addToQueue, isOnline } = useOffline();
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedMode, setSelectedMode] = useState<'easy' | 'medium' | 'advanced'>('easy');
  const [currentQuiz, setCurrentQuiz] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const subjects = ['Math', 'Science', 'Language', 'General Knowledge'];
  const modes = ['easy', 'medium', 'advanced'] as const;

  const startQuiz = (subject: string, mode: 'easy' | 'medium' | 'advanced') => {
    setSelectedSubject(subject);
    setSelectedMode(mode);
    
    // Get questions from sample data or use fallback
    const questions = (sampleQuizzes as any)[subject]?.[mode] || [
      {
        qId: '1',
        text: `Sample ${subject} question (${mode} level)`,
        options: [
          { id: 'a', text: 'Option A' },
          { id: 'b', text: 'Option B' },
          { id: 'c', text: 'Option C' },
          { id: 'd', text: 'Option D' }
        ],
        correctOptionId: 'b',
        explanation: `This is a sample explanation for ${subject} at ${mode} level.`
      },
      {
        qId: '2',
        text: `Another ${subject} question (${mode} level)`,
        options: [
          { id: 'a', text: 'Choice A' },
          { id: 'b', text: 'Choice B' },
          { id: 'c', text: 'Choice C' },
          { id: 'd', text: 'Choice D' }
        ],
        correctOptionId: 'c',
        explanation: `This is another sample explanation for ${subject} at ${mode} level.`
      },
      {
        qId: '3',
        text: `Third ${subject} question (${mode} level)`,
        options: [
          { id: 'a', text: 'Answer A' },
          { id: 'b', text: 'Answer B' },
          { id: 'c', text: 'Answer C' },
          { id: 'd', text: 'Answer D' }
        ],
        correctOptionId: 'a',
        explanation: `This is the third sample explanation for ${subject} at ${mode} level.`
      },
      {
        qId: '4',
        text: `Fourth ${subject} question (${mode} level)`,
        options: [
          { id: 'a', text: 'Solution A' },
          { id: 'b', text: 'Solution B' },
          { id: 'c', text: 'Solution C' },
          { id: 'd', text: 'Solution D' }
        ],
        correctOptionId: 'd',
        explanation: `This is the fourth sample explanation for ${subject} at ${mode} level.`
      },
      {
        qId: '5',
        text: `Fifth ${subject} question (${mode} level)`,
        options: [
          { id: 'a', text: 'Final A' },
          { id: 'b', text: 'Final B' },
          { id: 'c', text: 'Final C' },
          { id: 'd', text: 'Final D' }
        ],
        correctOptionId: 'b',
        explanation: `This is the fifth sample explanation for ${subject} at ${mode} level.`
      }
    ];
    
    setCurrentQuiz(questions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setCorrectAnswers(0);
    setQuizCompleted(false);
    setShowResult(false);
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return;

    const currentQuestion = currentQuiz[currentQuestionIndex];
    const correct = selectedAnswer === currentQuestion.correctOptionId;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setScore(score + 10); // 10 points per correct answer
      setCorrectAnswers(correctAnswers + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentQuiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer('');
      setShowResult(false);
    } else {
      // Quiz completed
      const finalScore = score + (isCorrect ? 10 : 0);
      const finalCorrectAnswers = correctAnswers + (isCorrect ? 1 : 0);
      
      setQuizCompleted(true);
      
      // Submit to offline queue
      addToQueue({
        type: 'quiz',
        payload: {
          subject: selectedSubject,
          mode: selectedMode,
          score: finalScore,
          totalQuestions: currentQuiz.length,
          correctAnswers: finalCorrectAnswers
        }
      });

      // Update local storage for immediate profile update
      try {
        const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        const profileData = JSON.parse(localStorage.getItem('studentProfile') || '{}');
        
        const updatedProfile = {
          ...profileData,
          points: (profileData.points || 0) + finalScore,
          level: Math.floor(((profileData.points || 0) + finalScore) / 500) + 1
        };
        
        localStorage.setItem('studentProfile', JSON.stringify(updatedProfile));
      } catch (error) {
        console.error('Error updating profile:', error);
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz([]);
    setSelectedSubject('');
    setSelectedAnswer('');
    setShowResult(false);
    setQuizCompleted(false);
    setScore(0);
    setCorrectAnswers(0);
  };

  if (currentQuiz.length > 0 && !quizCompleted) {
    const currentQuestion = currentQuiz[currentQuestionIndex];
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
          {/* Quiz Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">{selectedSubject} Quiz</h2>
                <p className="text-blue-100">Level: {selectedMode}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold">Question {currentQuestionIndex + 1} of {currentQuiz.length}</p>
                <p className="text-blue-100">Score: {score} points</p>
              </div>
            </div>
          </div>

          {/* Question */}
          <div className="p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              {currentQuestion.text}
            </h3>

            {/* Options */}
            <div className="space-y-4 mb-8">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => !showResult && setSelectedAnswer(option.id)}
                  disabled={showResult}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                    showResult
                      ? option.id === currentQuestion.correctOptionId
                        ? 'border-green-500 bg-green-50 text-green-800'
                        : option.id === selectedAnswer && !isCorrect
                        ? 'border-red-500 bg-red-50 text-red-800'
                        : 'border-gray-200 bg-gray-50'
                      : selectedAnswer === option.id
                      ? 'border-blue-500 bg-blue-50 text-blue-800'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="w-6 h-6 rounded-full border-2 border-current mr-3 flex items-center justify-center text-xs font-bold">
                      {option.id.toUpperCase()}
                    </span>
                    {option.text}
                    {showResult && option.id === currentQuestion.correctOptionId && (
                      <CheckCircle className="w-5 h-5 ml-auto text-green-600" />
                    )}
                    {showResult && option.id === selectedAnswer && !isCorrect && (
                      <XCircle className="w-5 h-5 ml-auto text-red-600" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Result Explanation */}
            {showResult && (
              <div className={`p-4 rounded-lg mb-6 ${
                isCorrect 
                  ? 'bg-green-50 border border-green-200' 
                  : 'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center mb-2">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 mr-2" />
                  )}
                  <span className={`font-semibold ${
                    isCorrect ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {isCorrect ? 'Correct!' : 'Incorrect'}
                  </span>
                  {isCorrect && <span className="ml-2 text-green-600">+10 points</span>}
                </div>
                <p className={isCorrect ? 'text-green-700' : 'text-red-700'}>
                  {currentQuestion.explanation}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-between">
              <button
                onClick={resetQuiz}
                className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Exit Quiz
              </button>
              
              {!showResult ? (
                <button
                  onClick={handleAnswerSubmit}
                  disabled={!selectedAnswer}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 flex items-center"
                >
                  {currentQuestionIndex < currentQuiz.length - 1 ? 'Next Question' : 'Complete Quiz'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (quizCompleted) {
    const finalScore = score + (isCorrect ? 10 : 0);
    const finalCorrectAnswers = correctAnswers + (isCorrect ? 1 : 0);
    const accuracy = Math.round((finalCorrectAnswers / currentQuiz.length) * 100);
    
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg border border-blue-100 p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Star className="w-10 h-10 text-white" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Quiz Completed!</h2>
          <p className="text-gray-600 mb-6">Great job on completing the {selectedSubject} quiz!</p>
          
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-2xl font-bold text-blue-600">{finalScore}</p>
              <p className="text-sm text-blue-800">Total Points</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-2xl font-bold text-green-600">{accuracy}%</p>
              <p className="text-sm text-green-800">Accuracy</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-2xl font-bold text-purple-600">{finalCorrectAnswers}/{currentQuiz.length}</p>
              <p className="text-sm text-purple-800">Correct</p>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={resetQuiz}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
            >
              Try Another Quiz
            </button>
            <p className="text-sm text-gray-600">
              {!isOnline && "Results saved offline - will sync when connected"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Hub</h1>
        <p className="text-gray-600">Choose a subject and difficulty level to start learning</p>
      </div>

      {/* Subject Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {subjects.map((subject) => (
          <div key={subject} className="bg-white rounded-xl shadow-lg border border-blue-100 p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                subject === 'Math' ? 'bg-blue-100' :
                subject === 'Science' ? 'bg-green-100' :
                subject === 'Language' ? 'bg-purple-100' :
                'bg-orange-100'
              }`}>
                <Book className={`w-6 h-6 ${
                  subject === 'Math' ? 'text-blue-600' :
                  subject === 'Science' ? 'text-green-600' :
                  subject === 'Language' ? 'text-purple-600' :
                  'text-orange-600'
                }`} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 ml-3">{subject}</h3>
            </div>
            
            <div className="space-y-2">
              {modes.map((mode) => (
                <button
                  key={mode}
                  onClick={() => startQuiz(subject, mode)}
                  className={`w-full p-3 text-left rounded-lg border-2 transition-colors capitalize ${
                    mode === 'easy' ? 'border-green-200 hover:border-green-300 hover:bg-green-50' :
                    mode === 'medium' ? 'border-yellow-200 hover:border-yellow-300 hover:bg-yellow-50' :
                    'border-red-200 hover:border-red-300 hover:bg-red-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{mode}</span>
                    <div className="flex items-center">
                      {Array.from({ length: mode === 'easy' ? 1 : mode === 'medium' ? 2 : 3 }).map((_, i) => (
                        <Brain key={i} className={`w-4 h-4 ml-1 ${
                          mode === 'easy' ? 'text-green-500' :
                          mode === 'medium' ? 'text-yellow-500' :
                          'text-red-500'
                        }`} />
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Learning Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3 mt-1">
              <span className="text-white font-bold text-sm">1</span>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Start Easy</h4>
              <p className="text-sm text-gray-600">Begin with easy questions to build confidence</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3 mt-1">
              <span className="text-white font-bold text-sm">2</span>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Read Explanations</h4>
              <p className="text-sm text-gray-600">Learn from detailed explanations after each question</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3 mt-1">
              <span className="text-white font-bold text-sm">3</span>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Practice Daily</h4>
              <p className="text-sm text-gray-600">Consistent practice leads to better results</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}