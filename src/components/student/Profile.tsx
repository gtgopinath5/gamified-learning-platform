import React, { useState, useEffect } from 'react';
import { User, Award, Star, Calendar, BookOpen, Phone } from 'lucide-react';

interface StudentProfile {
  name: string;
  classNumber: string;
  rollNumber: string;
  grade: string;
  points: number;
  level: number;
  parentName: string;
  parentContact: string;
  badges: Array<{
    id: string;
    name: string;
    dateEarned: string;
  }>;
  assignments: any[];
  exams: any[];
}

export function Profile() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/student/profile', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setProfile(data);
        // Store profile data locally for other components
        localStorage.setItem('studentProfile', JSON.stringify(data));
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      // Try to get profile from local storage or set sample data
      const localProfile = localStorage.getItem('studentProfile');
      if (localProfile) {
        try {
          setProfile(JSON.parse(localProfile));
        } catch {
          setDefaultProfile();
        }
      } else {
        setDefaultProfile();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const setDefaultProfile = () => {
    const defaultProfile = {
      name: 'Student Demo',
      classNumber: '10A',
      rollNumber: '001',
      grade: '10',
      points: 850,
      level: 3,
      parentName: 'Parent Demo',
      parentContact: '+1234567890',
      badges: [
        { id: '1', name: 'Math Whiz', dateEarned: '2024-01-15' },
        { id: '2', name: 'Reading Star', dateEarned: '2024-01-10' },
        { id: '3', name: 'Daily Streak', dateEarned: '2024-01-20' }
      ],
      assignments: [],
      exams: []
    };
    setProfile(defaultProfile);
    localStorage.setItem('studentProfile', JSON.stringify(defaultProfile));
  };

  // Listen for profile updates from other components
  useEffect(() => {
    const handleStorageChange = () => {
      const updatedProfile = localStorage.getItem('studentProfile');
      if (updatedProfile) {
        try {
          setProfile(JSON.parse(updatedProfile));
        } catch (error) {
          console.error('Error parsing updated profile:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also check for updates periodically
    const interval = setInterval(() => {
      const currentProfile = localStorage.getItem('studentProfile');
      if (currentProfile && profile) {
        try {
          const parsed = JSON.parse(currentProfile);
          if (parsed.points !== profile.points || parsed.level !== profile.level) {
            setProfile(parsed);
          }
        } catch (error) {
          console.error('Error checking profile updates:', error);
        }
      }
    }, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [profile]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Unable to load profile</p>
      </div>
    );
  }

  const levelProgress = ((profile.points % 500) / 500) * 100;
  const nextLevelPoints = Math.max(0, (profile.level * 500) - profile.points);

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white p-6">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">{profile.name}</h1>
            <p className="text-blue-100">Class {profile.classNumber} • Roll No: {profile.rollNumber} • Grade {profile.grade}</p>
            <div className="flex items-center space-x-4 mt-4">
              <div className="flex items-center">
                <Star className="w-5 h-5 mr-2" />
                <span className="font-semibold">{profile.points} Points</span>
              </div>
              <div className="flex items-center">
                <Award className="w-5 h-5 mr-2" />
                <span className="font-semibold">Level {profile.level}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Stats */}
        <div className="lg:col-span-2 space-y-6">
          {/* Level Progress */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Level Progress</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Level {profile.level}</span>
                <span className="text-gray-600">Level {profile.level + 1}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${levelProgress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 text-center">
                {nextLevelPoints > 0 ? `${nextLevelPoints} points to next level` : 'Level up available!'}
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {profile.badges.map((badge) => (
                <div key={badge.id} className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg p-4 text-center">
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Award className="w-6 h-6 text-yellow-800" />
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm">{badge.name}</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    {new Date(badge.dateEarned).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { action: 'Completed Math Quiz', points: 50, time: '2 hours ago', subject: 'Math' },
                { action: 'Earned "Reading Star" Badge', points: 100, time: '1 day ago', subject: 'Language' },
                { action: 'Finished Science Game', points: 75, time: '2 days ago', subject: 'Science' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium ${
                      activity.subject === 'Math' ? 'bg-blue-500' :
                      activity.subject === 'Science' ? 'bg-green-500' :
                      'bg-purple-500'
                    }`}>
                      {activity.subject.charAt(0)}
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-600">{activity.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                      +{activity.points} pts
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Parent Contact */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Parent Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <User className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-gray-900">{profile.parentName}</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-gray-900">{profile.parentContact}</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Current Grade</span>
                <span className="font-semibold text-blue-600">{profile.grade}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Points</span>
                <span className="font-semibold text-green-600">{profile.points}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Current Level</span>
                <span className="font-semibold text-purple-600">{profile.level}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Badges Earned</span>
                <span className="font-semibold text-yellow-600">{profile.badges.length}</span>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
            <div className="space-y-3">
              {[
                { title: 'Math Quiz', date: 'Jan 25', type: 'quiz' },
                { title: 'Science Exam', date: 'Jan 30', type: 'exam' },
                { title: 'Language Assignment', date: 'Feb 2', type: 'assignment' },
              ].map((event, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 text-blue-500 mr-2" />
                    <span className="text-sm font-medium text-gray-900">{event.title}</span>
                  </div>
                  <span className="text-xs text-gray-600">{event.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}