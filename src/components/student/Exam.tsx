import React, { useState, useEffect } from 'react';
import { Clock, FileText, AlertCircle, CheckCircle, Bookmark, ArrowLeft, ArrowRight } from 'lucide-react';

interface ExamQuestion {
  id: string;
  text: string;
  options: Array<{ id: string; text: string }>;
}

interface Exam {
  _id: string;
  title: string;
  startDateTime: string;
  endDateTime: string;
  durationMinutes: number;
  questions: ExamQuestion[];
  grade?: string;
  subject?: string;
}

export function Exam() {
  const [upcomingExams, setUpcomingExams] = useState<Exam[]>([]);
  const [activeExam, setActiveExam] = useState<Exam | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Set<string>>(new Set());
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [examStarted, setExamStarted] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);

  useEffect(() => {
    fetchUpcomingExams();
  }, []);

  useEffect(() => {
    if (examStarted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [examStarted, timeRemaining]);

  const fetchUpcomingExams = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/student/exams', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setUpcomingExams(data);
        
        // Check if any exam is currently active
        const now = new Date();
        const activeExamData = data.find((exam: Exam) => {
          const start = new Date(exam.startDateTime);
          const end = new Date(exam.endDateTime);
          return now >= start && now <= end;
        });

        if (activeExamData) {
          setActiveExam(activeExamData);
        }
      }
    } catch (error) {
      console.error('Error fetching exams:', error);
      // Set sample exams based on student's grade
      const studentProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
      const studentGrade = studentProfile.grade || '10';
      
      const sampleExams = [
        {
          _id: '1',
          title: `Mathematics Exam - Grade ${studentGrade}`,
          startDateTime: '2024-01-25T10:00:00',
          endDateTime: '2024-01-25T12:00:00',
          durationMinutes: 120,
          grade: studentGrade,
          subject: 'Mathematics',
          questions: [
            {
              id: '1',
              text: 'What is the value of 15 + 27?',
              options: [
                { id: 'a', text: '42' },
                { id: 'b', text: '41' },
                { id: 'c', text: '43' },
                { id: 'd', text: '40' }
              ]
            },
            {
              id: '2',
              text: 'Solve: 8 × 7',
              options: [
                { id: 'a', text: '54' },
                { id: 'b', text: '56' },
                { id: 'c', text: '58' },
                { id: 'd', text: '52' }
              ]
            },
            {
              id: '3',
              text: 'What is 144 ÷ 12?',
              options: [
                { id: 'a', text: '11' },
                { id: 'b', text: '12' },
                { id: 'c', text: '13' },
                { id: 'd', text: '14' }
              ]
            },
            {
              id: '4',
              text: 'Find the square root of 64',
              options: [
                { id: 'a', text: '6' },
                { id: 'b', text: '7' },
                { id: 'c', text: '8' },
                { id: 'd', text: '9' }
              ]
            },
            {
              id: '5',
              text: 'What is 25% of 80?',
              options: [
                { id: 'a', text: '15' },
                { id: 'b', text: '20' },
                { id: 'c', text: '25' },
                { id: 'd', text: '30' }
              ]
            }
          ]
        },
        {
          _id: '2',
          title: `Science Exam - Grade ${studentGrade}`,
          startDateTime: '2024-01-30T14:00:00',
          endDateTime: '2024-01-30T16:00:00',
          durationMinutes: 120,
          grade: studentGrade,
          subject: 'Science',
          questions: []
        }
      ];

      // Check if current time is within exam window
      const now = new Date();
      const activeExamData = sampleExams.find(exam => {
        const examStart = new Date(exam.startDateTime);
        const examEnd = new Date(exam.endDateTime);
        return now >= examStart && now <= examEnd;
      });

      if (activeExamData) {
        setActiveExam(activeExamData);
      } else {
        setUpcomingExams(sampleExams);
      }
    }
  };

  const startExam = () => {
    if (activeExam) {
      setExamStarted(true);
      setTimeRemaining(activeExam.durationMinutes * 60);
    }
  };

  const handleAnswerSelect = (questionId: string, answerId: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerId
    }));
  };

  const toggleBookmark = (questionId: string) => {
    setBookmarkedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const handleSubmitExam = async () => {
    if (!activeExam) return;

    try {
      const token = localStorage.getItem('token');
      const clientId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      await fetch(`http://localhost:5000/api/student/exam/${activeExam._id}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          answers,
          clientId
        })
      });

      setExamSubmitted(true);
    } catch (error) {
      console.error('Error submitting exam:', error);
      setExamSubmitted(true);
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getQuestionStatus = (questionId: string) => {
    if (bookmarkedQuestions.has(questionId) && answers[questionId]) return 'answered-bookmarked';
    if (bookmarkedQuestions.has(questionId)) return 'bookmarked';
    if (answers[questionId]) return 'answered';
    return 'unanswered';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'answered-bookmarked': return 'bg-purple-500 text-white';
      case 'bookmarked': return 'bg-yellow-500 text-white';
      case 'answered': return 'bg-green-500 text-white';
      default: return 'bg-gray-200 text-gray-700';
    }
  };

  const getStudentGrade = () => {
    const studentProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
    return studentProfile.grade || '10';
  };

  if (examSubmitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg border border-blue-100 p-8 text-center">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Exam Submitted Successfully!</h2>
          <p className="text-gray-600 mb-6">
            Your answers have been recorded. Results will be available after grading.
          </p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-700">
              Questions Answered: {Object.keys(answers).length} / {activeExam?.questions.length || 0}
            </p>
          </div>
          <button
            onClick={() => {
              setExamStarted(false);
              setActiveExam(null);
              setExamSubmitted(false);
              setAnswers({});
              setBookmarkedQuestions(new Set());
              setCurrentQuestionIndex(0);
              fetchUpcomingExams();
            }}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (activeExam && examStarted) {
    const currentQuestion = activeExam.questions[currentQuestionIndex];
    
    return (
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
          {/* Exam Header */}
          <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white p-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">{activeExam.title}</h2>
                <p className="text-red-100">Question {currentQuestionIndex + 1} of {activeExam.questions.length}</p>
                {activeExam.grade && (
                  <p className="text-red-100 text-sm">Grade {activeExam.grade} • {activeExam.subject}</p>
                )}
              </div>
              <div className="flex items-center space-x-6">
                <div className="flex items-center bg-white/10 rounded-lg px-3 py-2">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-mono text-lg">{formatTime(timeRemaining)}</span>
                </div>
                <button
                  onClick={handleSubmitExam}
                  className="bg-white text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors font-semibold"
                >
                  Submit Exam
                </button>
              </div>
            </div>
          </div>

          <div className="flex">
            {/* Question Navigation Sidebar */}
            <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Questions</h3>
              <div className="grid grid-cols-5 gap-2 mb-6">
                {activeExam.questions.map((question, index) => (
                  <button
                    key={question.id}
                    onClick={() => setCurrentQuestionIndex(index)}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-semibold transition-colors ${
                      index === currentQuestionIndex
                        ? 'ring-2 ring-blue-500 ring-offset-2'
                        : ''
                    } ${getStatusColor(getQuestionStatus(question.id))}`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              
              {/* Legend */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                  <span>Answered</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
                  <span>Bookmarked</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-purple-500 rounded mr-2"></div>
                  <span>Answered + Bookmarked</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-gray-200 rounded mr-2"></div>
                  <span>Unanswered</span>
                </div>
              </div>
            </div>

            {/* Question Content */}
            <div className="flex-1 p-8">
              <div className="mb-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 flex-1">
                    {currentQuestion.text}
                  </h3>
                  <button
                    onClick={() => toggleBookmark(currentQuestion.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      bookmarkedQuestions.has(currentQuestion.id)
                        ? 'bg-yellow-100 text-yellow-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Bookmark className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Answer Options */}
              <div className="space-y-4 mb-8">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleAnswerSelect(currentQuestion.id, option.id)}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                      answers[currentQuestion.id] === option.id
                        ? 'border-blue-500 bg-blue-50 text-blue-800'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center">
                      <span className="w-6 h-6 rounded-full border-2 border-current mr-3 flex items-center justify-center text-xs font-bold">
                        {option.id.toUpperCase()}
                      </span>
                      {option.text}
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between">
                <button
                  onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                  disabled={currentQuestionIndex === 0}
                  className="flex items-center px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </button>
                
                <button
                  onClick={() => setCurrentQuestionIndex(Math.min(activeExam.questions.length - 1, currentQuestionIndex + 1))}
                  disabled={currentQuestionIndex === activeExam.questions.length - 1}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeExam) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg border border-blue-100 p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{activeExam.title}</h2>
            <p className="text-gray-600">You have an active exam available</p>
            {activeExam.grade && (
              <p className="text-sm text-gray-500 mt-2">Grade {activeExam.grade} • {activeExam.subject}</p>
            )}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 mr-2" />
              <span className="font-semibold text-yellow-800">Important Instructions</span>
            </div>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Duration: {activeExam.durationMinutes} minutes</li>
              <li>• Total Questions: {activeExam.questions.length}</li>
              <li>• You can bookmark questions for review</li>
              <li>• Submit before time runs out</li>
              <li>• Once started, the timer cannot be paused</li>
            </ul>
          </div>

          <button
            onClick={startExam}
            className="w-full bg-gradient-to-r from-red-500 to-pink-600 text-white py-4 rounded-lg hover:from-red-600 hover:to-pink-700 transition-all duration-200 font-semibold text-lg"
          >
            Start Exam
          </button>
        </div>
      </div>
    );
  }

  const studentGrade = getStudentGrade();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Examinations - Grade {studentGrade}</h1>
        <p className="text-gray-600">View upcoming exams and take active ones for your grade level</p>
      </div>

      {upcomingExams.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upcomingExams
            .filter(exam => !exam.grade || exam.grade === studentGrade)
            .map((exam) => (
            <div key={exam._id} className="bg-white rounded-xl shadow-lg border border-blue-100 p-6">
              <div className="flex items-center mb-4">
                <FileText className="w-8 h-8 text-blue-600 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{exam.title}</h3>
                  <p className="text-sm text-gray-600">Duration: {exam.durationMinutes} minutes</p>
                  {exam.grade && (
                    <p className="text-sm text-purple-600">Grade {exam.grade} • {exam.subject}</p>
                  )}
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Start Time:</span>
                  <span className="font-medium">
                    {new Date(exam.startDateTime).toLocaleDateString()} at{' '}
                    {new Date(exam.startDateTime).toLocaleTimeString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">End Time:</span>
                  <span className="font-medium">
                    {new Date(exam.endDateTime).toLocaleDateString()} at{' '}
                    {new Date(exam.endDateTime).toLocaleTimeString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Questions:</span>
                  <span className="font-medium">{exam.questions?.length || 0}</span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Exam will be available during the scheduled time window
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Exams Scheduled</h3>
          <p className="text-gray-600">Check back later for upcoming examinations for Grade {studentGrade}</p>
        </div>
      )}
    </div>
  );
}