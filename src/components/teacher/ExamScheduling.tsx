import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Clock, Users, Settings } from 'lucide-react';

interface Exam {
  _id: string;
  title: string;
  startDateTime: string;
  endDateTime: string;
  durationMinutes: number;
  grade: string;
  subject: string;
  questions: any[];
}

interface Student {
  _id: string;
  name: string;
  grade: string;
  classNumber: string;
}

export function ExamScheduling() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
    duration: 60,
    grade: '',
    subject: '',
    questionSetId: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
    fetchExams();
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

  const fetchExams = async () => {
    // For demo purposes, set sample exams
    setExams([
      {
        _id: '1',
        title: 'Mathematics Mid-term Exam - Grade 10',
        startDateTime: '2024-01-25T10:00:00',
        endDateTime: '2024-01-25T12:00:00',
        durationMinutes: 120,
        grade: '10',
        subject: 'Mathematics',
        questions: []
      },
      {
        _id: '2',
        title: 'Science Chapter 1-3 Test - Grade 9',
        startDateTime: '2024-01-30T14:00:00',
        endDateTime: '2024-01-30T15:30:00',
        durationMinutes: 90,
        grade: '9',
        subject: 'Science',
        questions: []
      },
      {
        _id: '3',
        title: 'Language Skills Assessment - Grade 8',
        startDateTime: '2024-01-18T09:00:00',
        endDateTime: '2024-01-18T10:00:00',
        durationMinutes: 60,
        grade: '8',
        subject: 'Language',
        questions: []
      }
    ]);
  };

  const handleCreateExam = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const token = localStorage.getItem('token');
      const startDateTime = `${formData.startDate}T${formData.startTime}`;
      const endDateTime = `${formData.endDate}T${formData.endTime}`;

      const response = await fetch('http://localhost:5000/api/teacher/exam', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: formData.title,
          startDate: startDateTime,
          endDate: endDateTime,
          duration: formData.duration,
          grade: formData.grade,
          subject: formData.subject,
          questionSetId: '60f7b3b3e4b0c7001f8b4567' // Sample question set ID
        })
      });

      if (response.ok) {
        // Add to local exams for demo
        const newExam: Exam = {
          _id: Date.now().toString(),
          title: formData.title,
          startDateTime: startDateTime,
          endDateTime: endDateTime,
          durationMinutes: formData.duration,
          grade: formData.grade,
          subject: formData.subject,
          questions: []
        };
        setExams([...exams, newExam]);

        setFormData({
          title: '',
          startDate: '',
          startTime: '',
          endDate: '',
          endTime: '',
          duration: 60,
          grade: '',
          subject: '',
          questionSetId: ''
        });
        setShowCreateForm(false);
      }
    } catch (error) {
      console.error('Error creating exam:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStudentCountByGrade = (grade: string) => {
    return students.filter(student => student.grade === grade).length;
  };

  const getExamStatus = (exam: Exam) => {
    const now = new Date();
    const start = new Date(exam.startDateTime);
    const end = new Date(exam.endDateTime);

    if (now < start) return 'upcoming';
    if (now >= start && now <= end) return 'active';
    return 'completed';
  };

  const availableGrades = ['6', '7', '8', '9', '10', '11', '12'];
  const availableSubjects = ['Mathematics', 'Science', 'Language', 'General Knowledge', 'Technology', 'Engineering'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Exam Scheduling</h2>
          <p className="text-gray-600">Schedule and manage exams for students by grade level</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Schedule Exam
        </button>
      </div>

      {/* Exams List */}
      <div className="bg-white rounded-xl shadow-lg border border-green-100">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Scheduled Exams</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {exams.map((exam) => (
            <div key={exam._id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <h4 className="text-lg font-semibold text-gray-900">{exam.title}</h4>
                    <span className={`ml-3 px-2 py-1 text-xs font-medium rounded-full ${
                      getExamStatus(exam) === 'upcoming' 
                        ? 'bg-blue-100 text-blue-800' 
                        : getExamStatus(exam) === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {getExamStatus(exam)}
                    </span>
                    <span className="ml-2 px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full">
                      Grade {exam.grade}
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-2 md:grid-cols-5 gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(exam.startDateTime).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {new Date(exam.startDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(exam.endDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {exam.durationMinutes} minutes
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      {getStudentCountByGrade(exam.grade)} students
                    </div>
                    <div className="text-sm text-gray-600">
                      Subject: {exam.subject}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Exam Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-screen overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Schedule New Exam</h3>
            <form onSubmit={handleCreateExam} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Exam Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="e.g., Mathematics Mid-term Exam"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
                  <select
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select grade</option>
                    {availableGrades.map(grade => (
                      <option key={grade} value={grade}>Grade {grade}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select subject</option>
                    {availableSubjects.map(subject => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                  min="15"
                  max="240"
                  required
                />
              </div>

              {formData.grade && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <Users className="w-4 h-4 inline mr-1" />
                    This exam will be available to {getStudentCountByGrade(formData.grade)} students in Grade {formData.grade}
                  </p>
                </div>
              )}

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
                  {isLoading ? 'Scheduling...' : 'Schedule Exam'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}