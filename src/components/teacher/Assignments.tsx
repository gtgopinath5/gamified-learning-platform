import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Clock, BookOpen, Wifi, WifiOff, Users } from 'lucide-react';

interface Assignment {
  _id: string;
  title: string;
  description: string;
  subject: string;
  grade: string;
  dueDate: string;
  offlineFlag: boolean;
  createdAt: string;
  assignedStudents?: string[];
}

interface Student {
  _id: string;
  name: string;
  grade: string;
  classNumber: string;
}

export function Assignments() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: '',
    grade: '',
    dueDate: '',
    offlineAvailable: false,
    assignedStudents: [] as string[]
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
    fetchAssignments();
  }, []);

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/teacher/students', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setStudents(data);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
      // Set sample students for demo
      setStudents([
        { _id: '1', name: 'John Doe', grade: '6', classNumber: '6A' },
        { _id: '2', name: 'Jane Smith', grade: '7', classNumber: '7A' },
        { _id: '3', name: 'Bob Johnson', grade: '8', classNumber: '8A' },
        { _id: '4', name: 'Alice Brown', grade: '9', classNumber: '9A' },
        { _id: '5', name: 'Charlie Wilson', grade: '10', classNumber: '10A' },
      ]);
    }
  };

  const fetchAssignments = async () => {
    // For demo purposes, set sample assignments
    setAssignments([
      {
        _id: '1',
        title: 'Math Problem Set - Grade 6',
        subject: 'Mathematics',
        grade: '6',
        dueDate: '2024-01-20',
        description: 'Complete exercises 1-20 from Chapter 5: Basic Algebra',
        offlineFlag: true,
        createdAt: '2024-01-15',
        assignedStudents: ['1']
      },
      {
        _id: '2',
        title: 'Science Lab Report - Grade 7',
        subject: 'Science',
        grade: '7',
        dueDate: '2024-01-22',
        description: 'Write a detailed report on the photosynthesis experiment',
        offlineFlag: false,
        createdAt: '2024-01-16',
        assignedStudents: ['2']
      },
      {
        _id: '3',
        title: 'Essay Writing - Grade 8',
        subject: 'Language',
        grade: '8',
        dueDate: '2024-01-25',
        description: 'Write a 500-word essay on "My Favorite Season"',
        offlineFlag: true,
        createdAt: '2024-01-17',
        assignedStudents: ['3']
      }
    ]);
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/teacher/assignment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          offlineAvailable: formData.offlineAvailable
        })
      });

      if (response.ok) {
        // Add to local assignments for demo
        const newAssignment: Assignment = {
          _id: Date.now().toString(),
          ...formData,
          offlineFlag: formData.offlineAvailable,
          createdAt: new Date().toISOString()
        };
        setAssignments([...assignments, newAssignment]);
        
        setFormData({
          title: '',
          description: '',
          subject: '',
          grade: '',
          dueDate: '',
          offlineAvailable: false,
          assignedStudents: []
        });
        setShowCreateForm(false);
      }
    } catch (error) {
      console.error('Error creating assignment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStudentsByGrade = (grade: string) => {
    return students.filter(student => student.grade === grade);
  };

  const getAssignedStudentNames = (assignedStudents: string[] = []) => {
    return students
      .filter(student => assignedStudents.includes(student._id))
      .map(student => student.name)
      .join(', ');
  };

  const handleStudentSelection = (studentId: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        assignedStudents: [...formData.assignedStudents, studentId]
      });
    } else {
      setFormData({
        ...formData,
        assignedStudents: formData.assignedStudents.filter(id => id !== studentId)
      });
    }
  };

  const availableGrades = ['6', '7', '8', '9', '10', '11', '12'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Assignments</h2>
          <p className="text-gray-600">Create and manage assignments for your students by grade</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Assignment
        </button>
      </div>

      {/* Assignments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assignments.map((assignment) => (
          <div key={assignment._id} className="bg-white rounded-xl shadow-lg border border-green-100 p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <BookOpen className="w-6 h-6 text-green-600 mr-2" />
                <span className="text-sm font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
                  {assignment.subject}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                  Grade {assignment.grade}
                </span>
                {assignment.offlineFlag ? (
                  <Wifi className="w-5 h-5 text-blue-400" aria-label="Online only" />
                ) : (
                  <Wifi className="w-5 h-5 text-blue-500" aria-label="Online only" />
                )}
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{assignment.title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{assignment.description}</p>
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center text-sm text-gray-500">
                <Calendar className="w-4 h-4 mr-1" />
                Due: {new Date(assignment.dueDate).toLocaleDateString()}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="w-4 h-4 mr-1" />
                {Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days left
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center text-sm text-gray-500">
                <Users className="w-4 h-4 mr-1" />
                <span>{assignment.assignedStudents?.length || 0} students</span>
              </div>
              <div className="text-xs text-gray-500">
                {getAssignedStudentNames(assignment.assignedStudents) || 'No students assigned'}
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-xs text-gray-500">
                <span>0 submissions</span>
                <span>Grade: Not assigned</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Assignment Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-screen overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Create New Assignment</h3>
            <form onSubmit={handleCreateAssignment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Assignment title"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select subject</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Science">Science</option>
                    <option value="Language">Language</option>
                    <option value="General Knowledge">General Knowledge</option>
                    <option value="Technology">Technology</option>
                    <option value="Engineering">Engineering</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
                  <select
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value, assignedStudents: [] })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select grade</option>
                    {availableGrades.map(grade => (
                      <option key={grade} value={grade}>Grade {grade}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                  rows={3}
                  placeholder="Assignment description and instructions"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              {/* Student Selection */}
              {formData.grade && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Assign to Students (Grade {formData.grade})
                  </label>
                  <div className="max-h-40 overflow-y-auto border border-gray-200 rounded-lg p-3">
                    {getStudentsByGrade(formData.grade).map(student => (
                      <div key={student._id} className="flex items-center mb-2">
                        <input
                          type="checkbox"
                          id={`student-${student._id}`}
                          checked={formData.assignedStudents.includes(student._id)}
                          onChange={(e) => handleStudentSelection(student._id, e.target.checked)}
                          className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                        />
                        <label htmlFor={`student-${student._id}`} className="ml-2 text-sm text-gray-700">
                          {student.name} - Class {student.classNumber}
                        </label>
                      </div>
                    ))}
                    {getStudentsByGrade(formData.grade).length === 0 && (
                      <p className="text-sm text-gray-500">No students found for Grade {formData.grade}</p>
                    )}
                  </div>
                </div>
              )}

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="offlineAvailable"
                  checked={formData.offlineAvailable}
                  onChange={(e) => setFormData({ ...formData, offlineAvailable: e.target.checked })}
                  className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <label htmlFor="offlineAvailable" className="ml-2 text-sm text-gray-700">
                  Available offline
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 disabled:opacity-50"
                >
                  {isLoading ? 'Creating...' : 'Create Assignment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}