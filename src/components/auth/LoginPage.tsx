import React, { useState } from 'react';
import { GraduationCap, LogIn, User, Book, Settings } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'admin' | 'teacher' | 'student'>('student');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login(username, password);
      if (!success) {
        setError('Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('Login failed. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDefaultCredentials = (role: 'admin' | 'teacher' | 'student') => {
    setSelectedRole(role);
    switch (role) {
      case 'admin':
        setUsername('SIH');
        setPassword('Sih@123');
        break;
      case 'teacher':
        setUsername('teacher');
        setPassword('teacher@123');
        break;
      case 'student':
        setUsername('student');
        setPassword('student@123');
        break;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">EduGameHub</h1>
          <p className="text-gray-600">Gamified Learning Platform</p>
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-3">Select your role:</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { role: 'admin' as const, icon: Settings, label: 'Admin', color: 'from-red-500 to-pink-600' },
              { role: 'teacher' as const, icon: Book, label: 'Teacher', color: 'from-green-500 to-emerald-600' },
              { role: 'student' as const, icon: User, label: 'Student', color: 'from-blue-500 to-purple-600' }
            ].map(({ role, icon: Icon, label, color }) => (
              <button
                key={role}
                type="button"
                onClick={() => fillDefaultCredentials(role)}
                className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                  selectedRole === role
                    ? `bg-gradient-to-br ${color} text-white border-transparent shadow-lg transform scale-105`
                    : 'border-gray-200 hover:border-gray-300 bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5 mx-auto mb-1" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Enter your username"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Enter your password"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
            ) : (
              <>
                <LogIn className="w-5 h-5 mr-2" />
                Sign In
              </>
            )}
          </button>
        </form>

        <div className="mt-8 p-4 bg-gray-50 rounded-xl">
          <p className="text-xs text-gray-600 font-medium mb-2">Default Test Accounts:</p>
          <div className="grid grid-cols-1 gap-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-500">Admin:</span>
              <span className="font-mono">SIH / Sih@123</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Teacher:</span>
              <span className="font-mono">teacher / teacher@123</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Student:</span>
              <span className="font-mono">student / student@123</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}