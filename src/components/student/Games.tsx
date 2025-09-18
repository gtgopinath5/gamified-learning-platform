import React, { useState } from 'react';
import { Gamepad2, Star, Trophy, Zap, Target, Brain } from 'lucide-react';
import { useOffline } from '../../contexts/OfflineContext';

interface Game {
  id: string;
  title: string;
  subject: string;
  description: string;
  points: number;
  difficulty: 'easy' | 'medium' | 'hard';
  icon: React.ReactNode;
  color: string;
  grade: number;
}

const gamesByGrade: Record<number, Game[]> = {
  6: [
    {
      id: 'pizza-fraction-frenzy',
      title: 'Pizza Fraction Frenzy',
      subject: 'Mathematics',
      description: 'Learn fractions by dividing pizzas and serving customers',
      points: 50,
      difficulty: 'easy',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      grade: 6
    },
    {
      id: 'eco-farm-balance',
      title: 'Eco-Farm Balance',
      subject: 'Science',
      description: 'Manage an eco-friendly farm and learn about ecosystems',
      points: 60,
      difficulty: 'medium',
      icon: <Target className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      grade: 6
    },
    {
      id: 'code-the-robot',
      title: 'Code the Robot',
      subject: 'Technology',
      description: 'Program a robot to navigate through mazes and challenges',
      points: 55,
      difficulty: 'medium',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      grade: 6
    },
    {
      id: 'bridge-builder-junior',
      title: 'Bridge Builder Junior',
      subject: 'Engineering',
      description: 'Design and build bridges to solve engineering challenges',
      points: 65,
      difficulty: 'hard',
      icon: <Trophy className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      grade: 6
    }
  ],
  7: [
    {
      id: 'ratio-race',
      title: 'Ratio Race',
      subject: 'Mathematics',
      description: 'Master ratios and proportions in exciting racing challenges',
      points: 55,
      difficulty: 'medium',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      grade: 7
    },
    {
      id: 'weather-wizard',
      title: 'Weather Wizard',
      subject: 'Science',
      description: 'Predict weather patterns and understand meteorology',
      points: 60,
      difficulty: 'medium',
      icon: <Target className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      grade: 7
    },
    {
      id: 'app-inventor-quest',
      title: 'App Inventor Quest',
      subject: 'Technology',
      description: 'Create your first mobile apps with visual programming',
      points: 70,
      difficulty: 'hard',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      grade: 7
    },
    {
      id: 'simple-machines-simulator',
      title: 'Simple Machines Simulator',
      subject: 'Engineering',
      description: 'Explore levers, pulleys, and other simple machines',
      points: 65,
      difficulty: 'medium',
      icon: <Trophy className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      grade: 7
    }
  ],
  8: [
    {
      id: 'algebra-adventure',
      title: 'Algebra Adventure',
      subject: 'Mathematics',
      description: 'Solve algebraic equations in an epic adventure quest',
      points: 60,
      difficulty: 'medium',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      grade: 8
    },
    {
      id: 'chemical-reaction-lab',
      title: 'Chemical Reaction Lab',
      subject: 'Science',
      description: 'Conduct virtual chemistry experiments safely',
      points: 70,
      difficulty: 'hard',
      icon: <Target className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      grade: 8
    },
    {
      id: 'digital-artist',
      title: 'Digital Artist',
      subject: 'Technology',
      description: 'Create digital art while learning design principles',
      points: 65,
      difficulty: 'medium',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      grade: 8
    },
    {
      id: 'robot-rally',
      title: 'Robot Rally',
      subject: 'Engineering',
      description: 'Build and program robots for competitive challenges',
      points: 75,
      difficulty: 'hard',
      icon: <Trophy className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      grade: 8
    }
  ],
  9: [
    {
      id: 'geometry-quest',
      title: 'Geometry Quest',
      subject: 'Mathematics',
      description: 'Explore geometric shapes and theorems in 3D worlds',
      points: 65,
      difficulty: 'medium',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      grade: 9
    },
    {
      id: 'cell-city',
      title: 'Cell City',
      subject: 'Science',
      description: 'Manage a city where each building represents a cell organelle',
      points: 70,
      difficulty: 'hard',
      icon: <Target className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      grade: 9
    },
    {
      id: 'code-combat',
      title: 'Code Combat',
      subject: 'Technology',
      description: 'Learn programming through strategic combat scenarios',
      points: 80,
      difficulty: 'hard',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      grade: 9
    },
    {
      id: 'structural-engineer',
      title: 'Structural Engineer',
      subject: 'Engineering',
      description: 'Design buildings and structures that can withstand forces',
      points: 75,
      difficulty: 'hard',
      icon: <Trophy className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      grade: 9
    }
  ],
  10: [
    {
      id: 'statistics-story',
      title: 'Statistics Story',
      subject: 'Mathematics',
      description: 'Analyze data and create compelling statistical narratives',
      points: 70,
      difficulty: 'hard',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      grade: 10
    },
    {
      id: 'genetics-lab',
      title: 'Genetics Lab',
      subject: 'Science',
      description: 'Explore heredity and genetic engineering in virtual lab',
      points: 80,
      difficulty: 'hard',
      icon: <Target className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      grade: 10
    },
    {
      id: 'cybersecurity-defender',
      title: 'Cybersecurity Defender',
      subject: 'Technology',
      description: 'Protect networks from cyber attacks and learn security',
      points: 85,
      difficulty: 'hard',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      grade: 10
    },
    {
      id: 'drone-designer',
      title: 'Drone Designer',
      subject: 'Engineering',
      description: 'Design and test drones for various applications',
      points: 80,
      difficulty: 'hard',
      icon: <Trophy className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      grade: 10
    }
  ],
  11: [
    {
      id: 'calculus-challenge',
      title: 'Calculus Challenge',
      subject: 'Mathematics',
      description: 'Master derivatives and integrals through interactive challenges',
      points: 80,
      difficulty: 'hard',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      grade: 11
    },
    {
      id: 'physics-simulator',
      title: 'Physics Simulator',
      subject: 'Science',
      description: 'Experiment with advanced physics concepts and simulations',
      points: 85,
      difficulty: 'hard',
      icon: <Target className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      grade: 11
    },
    {
      id: 'ai-trainer',
      title: 'AI Trainer',
      subject: 'Technology',
      description: 'Train artificial intelligence models and understand machine learning',
      points: 90,
      difficulty: 'hard',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      grade: 11
    },
    {
      id: 'smart-city-planner',
      title: 'Smart City Planner',
      subject: 'Engineering',
      description: 'Design sustainable smart cities with IoT integration',
      points: 85,
      difficulty: 'hard',
      icon: <Trophy className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      grade: 11
    }
  ],
  12: [
    {
      id: 'advanced-calculus-modeling',
      title: 'Advanced Calculus & Modeling',
      subject: 'Mathematics',
      description: 'Apply advanced calculus to real-world modeling problems',
      points: 90,
      difficulty: 'hard',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      grade: 12
    },
    {
      id: 'biotech-innovator',
      title: 'Biotech Innovator',
      subject: 'Science',
      description: 'Develop biotechnology solutions for global challenges',
      points: 95,
      difficulty: 'hard',
      icon: <Target className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      grade: 12
    },
    {
      id: 'software-project-manager',
      title: 'Software Project Manager',
      subject: 'Technology',
      description: 'Lead software development projects from concept to deployment',
      points: 100,
      difficulty: 'hard',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      grade: 12
    },
    {
      id: 'renewable-energy-engineer',
      title: 'Renewable Energy Engineer',
      subject: 'Engineering',
      description: 'Design renewable energy systems for sustainable future',
      points: 95,
      difficulty: 'hard',
      icon: <Trophy className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      grade: 12
    }
  ]
};

export function Games() {
  const { addToQueue } = useOffline();
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameScore, setGameScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);

  // Get student's grade from profile or default to 6
  const getStudentGrade = () => {
    try {
      const profileData = JSON.parse(localStorage.getItem('studentProfile') || '{}');
      return parseInt(profileData.grade) || 6;
    } catch {
      return 6;
    }
  };

  const studentGrade = getStudentGrade();
  const availableGames = gamesByGrade[studentGrade] || gamesByGrade[6];

  const startGame = (game: Game) => {
    setSelectedGame(game);
    setGameStarted(true);
    setGameScore(0);
    setGameCompleted(false);
  };

  const completeGame = () => {
    if (!selectedGame) return;
    
    // Simulate game completion with random score
    const score = Math.floor(Math.random() * selectedGame.points) + (selectedGame.points * 0.5);
    setGameScore(Math.floor(score));
    setGameCompleted(true);

    // Add to offline queue
    addToQueue({
      type: 'game',
      payload: {
        gameId: selectedGame.id,
        points: Math.floor(score),
        difficulty: selectedGame.difficulty,
        subject: selectedGame.subject,
        grade: selectedGame.grade
      }
    });

    // Update local storage for immediate profile update
    try {
      const profileData = JSON.parse(localStorage.getItem('studentProfile') || '{}');
      const updatedProfile = {
        ...profileData,
        points: (profileData.points || 0) + Math.floor(score),
        level: Math.floor(((profileData.points || 0) + Math.floor(score)) / 500) + 1
      };
      localStorage.setItem('studentProfile', JSON.stringify(updatedProfile));
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const resetGame = () => {
    setSelectedGame(null);
    setGameStarted(false);
    setGameCompleted(false);
    setGameScore(0);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (gameCompleted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg border border-blue-100 p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Game Completed!</h2>
          <p className="text-gray-600 mb-6">Excellent work on {selectedGame?.title}!</p>
          
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 rounded-lg p-6">
              <p className="text-3xl font-bold text-blue-600">{gameScore}</p>
              <p className="text-sm text-blue-800">Points Earned</p>
            </div>
            <div className="bg-green-50 rounded-lg p-6">
              <p className="text-3xl font-bold text-green-600">{Math.round((gameScore / (selectedGame?.points || 1)) * 100)}%</p>
              <p className="text-sm text-green-800">Performance</p>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={resetGame}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
            >
              Play Another Game
            </button>
            <button
              onClick={() => selectedGame && startGame(selectedGame)}
              className="w-full border border-blue-500 text-blue-600 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Play Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameStarted && selectedGame) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
          {/* Game Header */}
          <div className={`bg-gradient-to-r ${selectedGame.color} text-white p-6`}>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                  {selectedGame.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{selectedGame.title}</h2>
                  <p className="text-white/80">{selectedGame.subject} • Grade {selectedGame.grade}</p>
                </div>
              </div>
              <button
                onClick={resetGame}
                className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
              >
                Exit Game
              </button>
            </div>
          </div>

          {/* Game Content */}
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <Gamepad2 className="w-16 h-16 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Game in Progress</h3>
              <p className="text-gray-600 mb-6">
                This is a demo of the {selectedGame.title} game interface.
                In a full implementation, this would contain the actual game mechanics.
              </p>
              
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h4 className="font-semibold text-gray-900 mb-4">Game Features:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-700">Interactive gameplay</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-700">Points-based scoring</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-700">Educational content</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-700">Progress tracking</span>
                  </div>
                </div>
              </div>

              <button
                onClick={completeGame}
                className={`bg-gradient-to-r ${selectedGame.color} text-white px-8 py-4 rounded-lg hover:shadow-lg transition-all duration-200 font-semibold text-lg`}
              >
                Complete Game & Earn Points
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Educational Games - Grade {studentGrade}</h1>
        <p className="text-gray-600">Learn while having fun with interactive educational games designed for your grade level</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Gamepad2 className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Games Available</h3>
              <p className="text-2xl font-bold text-gray-900">{availableGames.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Your Grade</h3>
              <p className="text-2xl font-bold text-gray-900">{studentGrade}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Trophy className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Max Points</h3>
              <p className="text-2xl font-bold text-gray-900">{Math.max(...availableGames.map(g => g.points))}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Zap className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Subjects</h3>
              <p className="text-2xl font-bold text-gray-900">{new Set(availableGames.map(g => g.subject)).size}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {availableGames.map((game) => (
          <div key={game.id} className="bg-white rounded-xl shadow-lg border border-blue-100 hover:shadow-xl transition-shadow overflow-hidden">
            <div className={`h-2 bg-gradient-to-r ${game.color}`}></div>
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${game.color} rounded-lg flex items-center justify-center text-white mr-4`}>
                  {game.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{game.title}</h3>
                  <p className="text-sm text-gray-600">{game.subject}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{game.points} pts</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium capitalize ${getDifficultyColor(game.difficulty)}`}>
                    {game.difficulty}
                  </span>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">{game.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-500">
                  <Star className="w-4 h-4 mr-1" />
                  <span>Grade {game.grade}</span>
                </div>
                <button
                  onClick={() => startGame(game)}
                  className={`bg-gradient-to-r ${game.color} text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-200 font-medium`}
                >
                  Play Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* How Games Work */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Grade {studentGrade} Learning Games</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Grade-Appropriate</h4>
            <p className="text-sm text-gray-600">Games designed specifically for Grade {studentGrade} curriculum and skill level</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Earn Points</h4>
            <p className="text-sm text-gray-600">Complete games successfully to earn points and advance your level</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Track Progress</h4>
            <p className="text-sm text-gray-600">Monitor your improvement across different subjects and skills</p>
          </div>
        </div>
      </div>
    </div>
  );
}