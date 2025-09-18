import React, { useState, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Clock, BookOpen, FileText, Gamepad2 } from 'lucide-react';

interface CalendarEvent {
  id: string;
  title: string;
  type: 'assignment' | 'exam' | 'quiz' | 'game';
  date: string;
  time?: string;
  subject: string;
  grade?: string;
  description?: string;
}

export function InteractiveCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const today = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startDate = new Date(firstDayOfMonth);
  startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay());

  const endDate = new Date(lastDayOfMonth);
  endDate.setDate(endDate.getDate() + (6 - lastDayOfMonth.getDay()));

  const calendarDays = [];
  let currentCalendarDate = new Date(startDate);

  while (currentCalendarDate <= endDate) {
    calendarDays.push(new Date(currentCalendarDate));
    currentCalendarDate.setDate(currentCalendarDate.getDate() + 1);
  }

  useEffect(() => {
    loadStudentEvents();
  }, []);

  const loadStudentEvents = () => {
    // Get student's grade from profile
    const studentProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
    const studentGrade = studentProfile.grade || '10';

    // Load events specific to the student's grade
    const studentEvents: CalendarEvent[] = [
      { 
        id: '1', 
        title: `Math Quiz - Grade ${studentGrade}`, 
        type: 'quiz', 
        date: '2024-01-25', 
        time: '10:00', 
        subject: 'Mathematics',
        grade: studentGrade,
        description: 'Algebra and basic equations quiz'
      },
      { 
        id: '2', 
        title: `Science Assignment - Grade ${studentGrade}`, 
        type: 'assignment', 
        date: '2024-01-27', 
        subject: 'Science',
        grade: studentGrade,
        description: 'Lab report on photosynthesis experiment'
      },
      { 
        id: '3', 
        title: `English Exam - Grade ${studentGrade}`, 
        type: 'exam', 
        date: '2024-01-30', 
        time: '14:00', 
        subject: 'Language',
        grade: studentGrade,
        description: 'Comprehensive English language exam'
      },
      { 
        id: '4', 
        title: `History Quiz - Grade ${studentGrade}`, 
        type: 'quiz', 
        date: '2024-02-02', 
        time: '11:00', 
        subject: 'History',
        grade: studentGrade,
        description: 'World War II history quiz'
      },
      { 
        id: '5', 
        title: `Math Game Challenge - Grade ${studentGrade}`, 
        type: 'game', 
        date: '2024-02-05', 
        subject: 'Mathematics',
        grade: studentGrade,
        description: 'Interactive math problem solving game'
      },
    ];

    setEvents(studentEvents);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const getEventsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'assignment': return <FileText className="w-3 h-3" />;
      case 'exam': return <FileText className="w-3 h-3" />;
      case 'quiz': return <BookOpen className="w-3 h-3" />;
      case 'game': return <Gamepad2 className="w-3 h-3" />;
      default: return <Calendar className="w-3 h-3" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'assignment': return 'bg-blue-500';
      case 'exam': return 'bg-red-500';
      case 'quiz': return 'bg-green-500';
      case 'game': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === month;
  };

  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];
  const todayEvents = getEventsForDate(today);
  const upcomingEvents = events
    .filter(event => new Date(event.date) > today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const studentProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
  const studentGrade = studentProfile.grade || '10';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Learning Calendar</h1>
        <p className="text-gray-600">View your assignments, exams, and learning activities for Grade {studentGrade}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
          {/* Calendar Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4">
            <div className="flex justify-between items-center">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-semibold">
                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <button
                onClick={() => navigateMonth('next')}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="p-4">
            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((date, index) => {
                const dayEvents = getEventsForDate(date);
                const isSelected = selectedDate?.toDateString() === date.toDateString();
                
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedDate(date)}
                    className={`p-2 min-h-[60px] text-left border rounded-lg transition-colors ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    } ${!isCurrentMonth(date) ? 'opacity-50' : ''}`}
                  >
                    <div className={`text-sm font-medium mb-1 ${
                      isToday(date) 
                        ? 'text-blue-600 bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center' 
                        : 'text-gray-900'
                    }`}>
                      {date.getDate()}
                    </div>
                    <div className="space-y-1">
                      {dayEvents.slice(0, 2).map(event => (
                        <div
                          key={event.id}
                          className={`flex items-center text-xs text-white p-1 rounded ${getEventColor(event.type)}`}
                        >
                          {getEventIcon(event.type)}
                          <span className="ml-1 truncate">{event.title.length > 8 ? event.title.substring(0, 8) + '...' : event.title}</span>
                        </div>
                      ))}
                      {dayEvents.length > 2 && (
                        <div className="text-xs text-gray-500">+{dayEvents.length - 2} more</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Event Details Sidebar */}
        <div className="space-y-6">
          {/* Today's Events */}
          <div className="bg-white rounded-xl shadow-lg border border-blue-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Schedule</h3>
            <div className="space-y-3">
              {todayEvents.length > 0 ? (
                todayEvents.map(event => (
                  <div key={event.id} className={`p-3 rounded-lg border-l-4 ${getEventColor(event.type).replace('bg-', 'border-l-')}`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900 text-sm">{event.title}</span>
                      {event.time && (
                        <div className="flex items-center text-xs text-gray-600">
                          <Clock className="w-3 h-3 mr-1" />
                          {event.time}
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-gray-600">{event.subject}</p>
                    {event.description && (
                      <p className="text-xs text-gray-500 mt-1">{event.description}</p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No events scheduled for today</p>
              )}
            </div>
          </div>

          {/* Selected Date Events */}
          {selectedDate && (
            <div className="bg-white rounded-xl shadow-lg border border-blue-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {selectedDate.toLocaleDateString('en-US', { 
                  weekday: 'long',
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h3>
              <div className="space-y-3">
                {selectedDateEvents.length > 0 ? (
                  selectedDateEvents.map(event => (
                    <div key={event.id} className={`p-4 rounded-lg border-l-4 ${getEventColor(event.type).replace('bg-', 'border-l-')} bg-gray-50`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <div className={`p-1 rounded ${getEventColor(event.type)} text-white mr-2`}>
                            {getEventIcon(event.type)}
                          </div>
                          <span className="font-medium text-gray-900">{event.title}</span>
                        </div>
                        {event.time && (
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="w-4 h-4 mr-1" />
                            {event.time}
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{event.subject}</p>
                      {event.description && (
                        <p className="text-xs text-gray-500">{event.description}</p>
                      )}
                      {event.grade && (
                        <p className="text-xs text-purple-600 mt-1">Grade {event.grade}</p>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">No events on this date</p>
                )}
              </div>
            </div>
          )}

          {/* Upcoming Events */}
          <div className="bg-white rounded-xl shadow-lg border border-blue-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Upcoming Events</h3>
            <div className="space-y-3">
              {upcomingEvents.map(event => (
                <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className={`p-1 rounded ${getEventColor(event.type)} text-white mr-3`}>
                      {getEventIcon(event.type)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{event.title}</p>
                      <p className="text-xs text-gray-600">{event.subject}</p>
                      {event.grade && (
                        <p className="text-xs text-purple-600">Grade {event.grade}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-600">
                      {new Date(event.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </p>
                    {event.time && (
                      <p className="text-xs text-gray-500">{event.time}</p>
                    )}
                  </div>
                </div>
              ))}
              {upcomingEvents.length === 0 && (
                <p className="text-gray-500 text-sm">No upcoming events</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}