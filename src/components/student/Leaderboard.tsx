import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Award, Crown, TrendingUp } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
  level: number;
  classNumber: string;
  grade: string;
  change?: number; // Position change from last week
}

export function Leaderboard() {
  const [scope, setScope] = useState<'global' | 'class' | 'grade'>('grade');
  const [sortBy, setSortBy] = useState<'points' | 'name'>('points');
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentStudentRank, setCurrentStudentRank] = useState<number>(0);

  useEffect(() => {
    fetchLeaderboard();
  }, [scope, sortBy]);

  const fetchLeaderboard = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/student/leaderboard?scope=${scope}&sort=${sortBy}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setLeaderboard(data);
        
        // Find current student's rank
        const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        const studentProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
        const currentStudentEntry = data.find((entry: LeaderboardEntry) => 
          entry.name === currentUser.name || entry.name === studentProfile.name
        );
        setCurrentStudentRank(currentStudentEntry?.rank || 0);
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      // Generate sample data based on current student's grade
      generateSampleLeaderboard();
    } finally {
      setIsLoading(false);
    }
  };

  const generateSampleLeaderboard = () => {
    const studentProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
    const currentGrade = studentProfile.grade || '10';
    const currentPoints = studentProfile.points || 850;
    
    // Generate sample students for the same grade
    const sampleStudents = [
      { name: 'Alex Chen', points: 2850, level: 8, classNumber: `${currentGrade}A`, change: 2 },
      { name: 'Sarah Johnson', points: 2720, level: 7, classNumber: `${currentGrade}B`, change: -1 },
      { name: 'Michael Brown', points: 2650, level: 7, classNumber: `${currentGrade}A`, change: 0 },
      { name: 'Emma Wilson', points: 2480, level: 6, classNumber: `${currentGrade}C`, change: 3 },
      { name: 'David Lee', points: 2350, level: 6, classNumber: `${currentGrade}B`, change: -2 },
      { name: 'Olivia Davis', points: 2200, level: 5, classNumber: `${currentGrade}A`, change: 1 },
      { name: studentProfile.name || 'Student Demo', points: currentPoints, level: studentProfile.level || 3, classNumber: studentProfile.classNumber || `${currentGrade}A`, change: 0 },
      { name: 'James Miller', points: 2150, level: 5, classNumber: `${currentGrade}C`, change: -1 },
      { name: 'Sophie Anderson', points: 2050, level: 5, classNumber: `${currentGrade}B`, change: 0 },
      { name: 'Ryan Taylor', points: 1950, level: 4, classNumber: `${currentGrade}A`, change: 2 },
      { name: 'Maya Patel', points: 1850, level: 4, classNumber: `${currentGrade}C`, change: -1 },
    ];

    // Sort by points and assign ranks
    const sortedStudents = sampleStudents
      .sort((a, b) => b.points - a.points)
      .map((student, index) => ({
        ...student,
        rank: index + 1,
        grade: currentGrade
      }));

    setLeaderboard(sortedStudents);
    
    // Find current student's rank
    const currentStudentEntry = sortedStudents.find(entry => 
      entry.name === (studentProfile.name || 'Student Demo')
    );
    setCurrentStudentRank(currentStudentEntry?.rank || 0);
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-orange-500" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-gray-600">#{rank}</span>;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-400 to-yellow-500';
    if (rank === 2) return 'bg-gradient-to-r from-gray-300 to-gray-400';
    if (rank === 3) return 'bg-gradient-to-r from-orange-400 to-orange-500';
    return 'bg-gray-100';
  };

  const getChangeIcon = (change?: number) => {
    if (!change) return null;
    if (change > 0) {
      return (
        <div className="flex items-center text-green-600">
          <TrendingUp className="w-3 h-3 mr-1" />
          <span className="text-xs">+{change}</span>
        </div>
      );
    }
    if (change < 0) {
      return (
        <div className="flex items-center text-red-600">
          <TrendingUp className="w-3 h-3 mr-1 transform rotate-180" />
          <span className="text-xs">{change}</span>
        </div>
      );
    }
    return <span className="text-xs text-gray-500">—</span>;
  };

  const getCurrentStudentGrade = () => {
    const studentProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
    return studentProfile.grade || '10';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  const currentGrade = getCurrentStudentGrade();
  const filteredLeaderboard = scope === 'grade' 
    ? leaderboard.filter(entry => entry.grade === currentGrade)
    : leaderboard;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Leaderboard</h1>
        <p className="text-gray-600">See how you rank against other students in Grade {currentGrade}</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Scope</label>
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value as 'global' | 'class' | 'grade')}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="grade">My Grade ({currentGrade})</option>
              <option value="class">My Class</option>
              <option value="global">All Students</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'points' | 'name')}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="points">Points</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border border-blue-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Top Performers - Grade {currentGrade}</h2>
        <div className="flex justify-center items-end space-x-4">
          {/* 2nd Place */}
          {filteredLeaderboard[1] && (
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center mb-3">
                <span className="text-white font-bold text-lg">
                  {filteredLeaderboard[1].name.charAt(0)}
                </span>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-4 mb-2">
                <Medal className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                <p className="font-semibold text-sm text-gray-900">{filteredLeaderboard[1].name}</p>
                <p className="text-xs text-gray-600">Class {filteredLeaderboard[1].classNumber}</p>
                <p className="font-bold text-gray-700">{filteredLeaderboard[1].points} pts</p>
              </div>
              <div className="h-16 bg-gradient-to-t from-gray-300 to-gray-400 rounded-t-lg"></div>
            </div>
          )}

          {/* 1st Place */}
          {filteredLeaderboard[0] && (
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mb-3">
                <span className="text-white font-bold text-xl">
                  {filteredLeaderboard[0].name.charAt(0)}
                </span>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-4 mb-2">
                <Crown className="w-6 h-6 text-yellow-500 mx-auto mb-1" />
                <p className="font-semibold text-gray-900">{filteredLeaderboard[0].name}</p>
                <p className="text-xs text-gray-600">Class {filteredLeaderboard[0].classNumber}</p>
                <p className="font-bold text-yellow-600">{filteredLeaderboard[0].points} pts</p>
              </div>
              <div className="h-20 bg-gradient-to-t from-yellow-400 to-yellow-500 rounded-t-lg"></div>
            </div>
          )}

          {/* 3rd Place */}
          {filteredLeaderboard[2] && (
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center mb-3">
                <span className="text-white font-bold text-lg">
                  {filteredLeaderboard[2].name.charAt(0)}
                </span>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-4 mb-2">
                <Award className="w-6 h-6 text-orange-500 mx-auto mb-1" />
                <p className="font-semibold text-sm text-gray-900">{filteredLeaderboard[2].name}</p>
                <p className="text-xs text-gray-600">Class {filteredLeaderboard[2].classNumber}</p>
                <p className="font-bold text-orange-600">{filteredLeaderboard[2].points} pts</p>
              </div>
              <div className="h-12 bg-gradient-to-t from-orange-400 to-orange-500 rounded-t-lg"></div>
            </div>
          )}
        </div>
      </div>

      {/* Full Leaderboard */}
      <div className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Full Rankings - Grade {currentGrade}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rank
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Class
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Points
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Change
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredLeaderboard.map((entry) => {
                const isCurrentStudent = entry.name === (JSON.parse(localStorage.getItem('studentProfile') || '{}').name || 'Student Demo');
                
                return (
                  <tr key={entry.rank} className={`hover:bg-gray-50 transition-colors ${
                    isCurrentStudent ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                  }`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${getRankBadgeColor(entry.rank)}`}>
                          {entry.rank <= 3 ? (
                            getRankIcon(entry.rank)
                          ) : (
                            <span className="text-xs font-bold text-gray-600">#{entry.rank}</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-medium">
                            {entry.name.charAt(0)}
                          </span>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-900">{entry.name}</p>
                          {isCurrentStudent && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              You
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {entry.classNumber}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        Level {entry.level}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-lg font-bold text-gray-900">{entry.points.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4">
                      {getChangeIcon(entry.change)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Personal Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <Trophy className="w-8 h-8 text-yellow-500 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-gray-500">Your Rank</h3>
              <p className="text-2xl font-bold text-gray-900">#{currentStudentRank || 'N/A'}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-green-500 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-gray-500">Your Grade</h3>
              <p className="text-2xl font-bold text-green-600">{currentGrade}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center">
            <Award className="w-8 h-8 text-blue-500 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-gray-500">Total Students</h3>
              <p className="text-2xl font-bold text-blue-600">{filteredLeaderboard.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}