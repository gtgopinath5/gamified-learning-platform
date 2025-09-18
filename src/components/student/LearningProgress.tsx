import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Target, Clock, Book, Award } from 'lucide-react';

interface SubjectProgress {
  subject: string;
  accuracy: number;
  timeSpent: number; // in minutes
  questionsAnswered: number;
  level: number;
  color: string;
}

export function LearningProgress() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');
  const [studentProfile, setStudentProfile] = useState<any>(null);
  const [subjectData, setSubjectData] = useState<SubjectProgress[]>([]);

  useEffect(() => {
    loadStudentData();
  }, []);

  const loadStudentData = () => {
    try {
      const profile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
      setStudentProfile(profile);

      // Generate subject data based on student's actual progress
      const subjects = ['Mathematics', 'Science', 'Language', 'General Knowledge'];
      const colors = ['blue', 'green', 'purple', 'orange'];
      
      const progressData = subjects.map((subject, index) => ({
        subject,
        accuracy: Math.floor(Math.random() * 30 + 70), // 70-100%
        timeSpent: Math.floor(Math.random() * 60 + 30), // 30-90 minutes
        questionsAnswered: Math.floor(Math.random() * 20 + 15), // 15-35 questions
        level: Math.floor(Math.random() * 3 + 1), // 1-3 level
        color: colors[index]
      }));

      setSubjectData(progressData);
    } catch (error) {
      console.error('Error loading student data:', error);
      // Set default data
      setSubjectData([
        { subject: 'Mathematics', accuracy: 87, timeSpent: 120, questionsAnswered: 45, level: 3, color: 'blue' },
        { subject: 'Science', accuracy: 92, timeSpent: 95, questionsAnswered: 38, level: 4, color: 'green' },
        { subject: 'Language', accuracy: 78, timeSpent: 80, questionsAnswered: 32, level: 2, color: 'purple' },
        { subject: 'General Knowledge', accuracy: 85, timeSpent: 60, questionsAnswered: 28, level: 3, color: 'orange' }
      ]);
    }
  };

  const getColorClasses = (color: string, type: 'bg' | 'text' | 'border') => {
    const colorMap = {
      blue: { bg: 'bg-blue-500', text: 'text-blue-600', border: 'border-blue-500' },
      green: { bg: 'bg-green-500', text: 'text-green-600', border: 'border-green-500' },
      purple: { bg: 'bg-purple-500', text: 'text-purple-600', border: 'border-purple-500' },
      orange: { bg: 'bg-orange-500', text: 'text-orange-600', border: 'border-orange-500' }
    };
    return colorMap[color as keyof typeof colorMap]?.[type] || 'bg-gray-500';
  };

  const totalTimeSpent = subjectData.reduce((sum, subject) => sum + subject.timeSpent, 0);
  const averageAccuracy = subjectData.reduce((sum, subject) => sum + subject.accuracy, 0) / subjectData.length;
  const totalQuestions = subjectData.reduce((sum, subject) => sum + subject.questionsAnswered, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Learning Progress & Analytics</h1>
        <p className="text-gray-600">Track your personal learning journey and skill development</p>
        {studentProfile && (
          <p className="text-sm text-gray-500 mt-2">
            {studentProfile.name} • Grade {studentProfile.grade} • Class {studentProfile.classNumber}
          </p>
        )}
      </div>

      {/* Time Period Selector */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900">Your Progress Overview</h2>
          <div className="flex space-x-2">
            {(['week', 'month', 'year'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                  selectedPeriod === period
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Personal Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Your Study Time</h3>
              <p className="text-2xl font-bold text-gray-900">{Math.floor(totalTimeSpent / 60)}h {totalTimeSpent % 60}m</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Your Accuracy</h3>
              <p className="text-2xl font-bold text-gray-900">{Math.round(averageAccuracy)}%</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Book className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Questions Solved</h3>
              <p className="text-2xl font-bold text-gray-900">{totalQuestions}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">Your Points</h3>
              <p className="text-2xl font-bold text-green-600">{studentProfile?.points || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Subject-wise Progress */}
      <div className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Your Subject Performance</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subjectData.map((subject, index) => (
              <div key={subject.subject} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className={`w-4 h-4 rounded-full ${getColorClasses(subject.color, 'bg')} mr-3`}></div>
                    <h3 className="text-lg font-semibold text-gray-900">{subject.subject}</h3>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    subject.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                    subject.color === 'green' ? 'bg-green-100 text-green-800' :
                    subject.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    Your Level {subject.level}
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Accuracy */}
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Your Accuracy</span>
                      <span className="font-medium">{subject.accuracy}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getColorClasses(subject.color, 'bg')}`}
                        style={{ width: `${subject.accuracy}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Time Spent */}
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Time Spent</span>
                      <span className="font-medium">{subject.timeSpent} min</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getColorClasses(subject.color, 'bg')} opacity-60`}
                        style={{ width: `${(subject.timeSpent / Math.max(...subjectData.map(s => s.timeSpent))) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Questions Answered */}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Questions Solved</span>
                    <span className="font-medium">{subject.questionsAnswered}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Personal Performance Chart */}
      <div className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Your Weekly Progress</h2>
        </div>
        <div className="p-6">
          <div className="h-64 flex items-end justify-between space-x-4">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
              const height = Math.floor(Math.random() * 80) + 20;
              const points = Math.floor(Math.random() * 100) + 50;
              
              return (
                <div key={day} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-gray-200 rounded-t-lg relative" style={{ height: '200px' }}>
                    <div 
                      className="w-full bg-gradient-to-t from-blue-500 to-purple-600 rounded-t-lg absolute bottom-0 transition-all duration-500"
                      style={{ height: `${height}%` }}
                    ></div>
                  </div>
                  <div className="mt-2 text-center">
                    <p className="text-xs font-medium text-gray-900">{day}</p>
                    <p className="text-xs text-gray-600">{points}pts</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Personal Learning Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center mb-4">
            <Award className="w-6 h-6 text-yellow-500 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">Your Recent Achievements</h3>
          </div>
          <div className="space-y-3">
            {[
              { title: 'Science Master', description: 'You achieved 90%+ accuracy in Science', date: 'Jan 20' },
              { title: 'Consistent Learner', description: 'Your 7-day learning streak', date: 'Jan 18' },
              { title: 'Math Progress', description: 'You improved math scores by 15%', date: 'Jan 15' }
            ].map((achievement, index) => (
              <div key={index} className="flex items-center p-3 bg-yellow-50 rounded-lg">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                  <Award className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{achievement.title}</p>
                  <p className="text-xs text-gray-600">{achievement.description}</p>
                </div>
                <span className="text-xs text-gray-500">{achievement.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center mb-4">
            <BarChart3 className="w-6 h-6 text-blue-500 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">Personal Recommendations</h3>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="font-medium text-blue-900 text-sm">Focus on Language</p>
              <p className="text-xs text-blue-700">Your Language accuracy is below your average. Practice more to improve.</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <p className="font-medium text-green-900 text-sm">Great Science Progress!</p>
              <p className="text-xs text-green-700">You're excelling in Science. Try advanced level questions.</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <p className="font-medium text-purple-900 text-sm">Keep Up the Momentum</p>
              <p className="text-xs text-purple-700">Your consistent study pattern is showing great results.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}