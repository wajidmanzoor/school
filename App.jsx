import React, { useState } from 'react';
import {
  BookOpen, Users, GraduationCap, Calendar, MessageSquare,
  Bell, FileText, BarChart3, MapPin, Volume2, CreditCard,
  Clock, Award, TrendingUp, Download, Send, Star,
  Home, User, Settings, LogOut, ChevronRight,
  Eye, EyeOff, ArrowLeft
} from 'lucide-react';

// Mock Users Data
const mockUsers = {
  students: [
    { id: 'alex.johnson', password: 'student123', name: 'Alex Johnson', studentId: 'ST2024001', class: 'Grade 10-A' },
    { id: 'emma.davis', password: 'student123', name: 'Emma Davis', studentId: 'ST2024002', class: 'Grade 10-B' }
  ],
  parents: [
    {
      id: 'sarah.johnson', password: 'parent123', name: 'Sarah Johnson', childName: 'Alex Johnson', childClass: 'Grade 10-A'
    },
    { id: 'mike.davis', password: 'parent123', name: 'Mike Davis', childName: 'Emma Davis', childClass: 'Grade 10-B' }
  ],
  teachers: [
    {
      id: 'emily.smith', password: 'teacher123', name: 'Ms. Emily Smith', subject: 'Mathematics', classes: ['Grade 10-A',
        'Grade 10-B']
    },
    {
      id: 'john.wilson', password: 'teacher123', name: 'Mr. John Wilson', subject: 'Physics', classes: ['Grade 10-A', 'Grade
9 - C'] }
      ]
    };

  const SEaaSPlatform = () => {
    const [currentPage, setCurrentPage] = useState('home');
    const [currentUser, setCurrentUser] = useState(null);
    const [userType, setUserType] = useState('');
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    // Login handler
    const handleLogin = (type) => {
      console.log('Login attempt:', { type, username: loginData.username, password: loginData.password });

      const users = mockUsers[type];
      console.log('Available users for', type, ':', users);

      const user = users.find(u => u.id === loginData.username && u.password === loginData.password);
      console.log('Found user:', user);

      if (user) {
        setCurrentUser(user);
        setUserType(type.slice(0, -1));
        setCurrentPage(`${type.slice(0, -1)}-dashboard`);
        setLoginData({ username: '', password: '' });
        setActiveTab('dashboard');

        // Set notifications based on user type
        if (type === 'students') {
          setNotifications([
            { id: 1, message: "Math homework due tomorrow", time: "2 hours ago" },
            { id: 2, message: "New grade posted for Physics", time: "1 day ago" }
          ]);
        } else if (type === 'parents') {
          setNotifications([
            { id: 1, message: "New message from teacher", time: "1 hour ago" },
            { id: 2, message: "Fee payment reminder", time: "2 days ago" }
          ]);
        } else {
          setNotifications([
            { id: 1, message: "Attendance report generated", time: "30 minutes ago" },
            { id: 2, message: "Parent meeting request", time: "3 hours ago" }
          ]);
        }
      } else {
        alert('Invalid credentials! Try: alex.johnson / student123');
      }
    };

    const handleLogout = () => {
      setCurrentUser(null);
      setUserType('');
      setCurrentPage('home');
      setActiveTab('dashboard');
      setNotifications([]);
      setShowNotifications(false);
    };

    // Home Page Component
    const HomePage = () => (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-12">
            <div className="flex justify-center items-center mb-6">
              <BookOpen className="h-16 w-16 text-white mr-4" />
              <h1 className="text-5xl font-bold text-white">SEaaS Platform</h1>
            </div>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Smart Education-as-a-Service: Connecting students, parents, and teachers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20">
              <div className="bg-blue-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <User className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Student Portal</h3>
              <p className="text-white/80 mb-6">
                Access your schedules, grades, assignments, and track your bus location.
              </p>
              <button onClick={() => setCurrentPage('student-login')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg
          transition-colors"
              >
                Student Login
              </button>
              <div className="mt-4 text-sm text-white/60">
                Demo: alex.johnson / student123
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20">
              <div className="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Parent Portal</h3>
              <p className="text-white/80 mb-6">
                Monitor your child's progress and communicate with teachers.
              </p>
              <button onClick={() => setCurrentPage('parent-login')}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg
          transition-colors"
              >
                Parent Login
              </button>
              <div className="mt-4 text-sm text-white/60">
                Demo: sarah.johnson / parent123
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20">
              <div className="bg-purple-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Teacher Portal</h3>
              <p className="text-white/80 mb-6">
                Manage classes and track student performance efficiently.
              </p>
              <button onClick={() => setCurrentPage('teacher-login')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg
          transition-colors"
              >
                Teacher Login
              </button>
              <div className="mt-4 text-sm text-white/60">
                Demo: emily.smith / teacher123
              </div>
            </div>
          </div>
        </div>
      </div>
    );

    // Login Page Component
    const LoginPage = ({ type, color }) => (
      <div className={`min-h-screen bg-gradient-to-br ${color}`}>
        <div className="container mx-auto px-4 py-8">
          <button onClick={() => setCurrentPage('home')}
            className="flex items-center text-white hover:text-white/80 mb-8"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </button>

          <div className="max-w-md mx-auto">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-center mb-8">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {type === 'student' &&
                    <User className="h-8 w-8 text-blue-600" />}
                  {type === 'parent' &&
                    <Users className="h-8 w-8 text-green-600" />}
                  {type === 'teacher' &&
                    <GraduationCap className="h-8 w-8 text-purple-600" />}
                </div>
                <h2 className="text-2xl font-bold text-white capitalize">{type} Login</h2>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                console.log('Form submitted with:', loginData);
                handleLogin(`${type}s`);
              }} className="space-y-6">
                <div>
                  <label className="block text-white mb-2">Username</label>
                  <input type="text" value={loginData.username} onChange={(e) => {
                    console.log('Username changed to:', e.target.value);
                    setLoginData(prev => ({ ...prev, username: e.target.value }));
                  }}
                    className="w-full p-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60
            focus:outline-none focus:ring-2 focus:ring-white/50"
                    placeholder="Enter your username"
                    autoComplete="username"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white mb-2">Password</label>
                  <div className="relative">
                    <input type={showPassword ? "text" : "password"} value={loginData.password} onChange={(e) => {
                      console.log('Password changed');
                      setLoginData(prev => ({ ...prev, password: e.target.value }));
                    }}
                      className="w-full p-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 pr-12
              focus:outline-none focus:ring-2 focus:ring-white/50"
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                    />
                    <button type="button" onClick={(e) => {
                      e.preventDefault();
                      setShowPassword(!showPassword);
                    }}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white/80"
                    >
                      {showPassword ?
                        <EyeOff className="h-5 w-5" /> :
                        <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <button type="submit"
                  className="w-full bg-white text-gray-800 font-semibold py-3 px-6 rounded-lg hover:bg-white/90 transition-colors">
                  Login
                </button>
              </form>

              <div className="mt-8 p-4 bg-white/10 rounded-lg border border-white/20">
                <h4 className="text-white font-semibold mb-2">Demo Credentials:</h4>
                <div className="text-sm text-white/80 space-y-1">
                  {type === 'student' && (
                    <div>alex.johnson / student123</div>
                  )}
                  {type === 'parent' && (
                    <div>sarah.johnson / parent123</div>
                  )}
                  {type === 'teacher' && (
                    <div>emily.smith / teacher123</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

    // Student Dashboard
    const StudentDashboard = () => (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <User className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentUser.name}</h2>
              <p className="opacity-90">{currentUser.class} • ID: {currentUser.studentId}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Today's Schedule</h3>
              <Calendar className="h-5 w-5 text-blue-500" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                <div className="text-sm font-medium text-blue-600">09:00</div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Mathematics</div>
                  <div className="text-xs text-gray-500">Ms. Smith • Room 101</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                <div className="text-sm font-medium text-blue-600">10:30</div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Physics</div>
                  <div className="text-xs text-gray-500">Mr. Wilson • Lab 2</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Performance</h3>
              <BarChart3 className="h-5 w-5 text-green-500" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Mathematics</span>
                <span className="text-sm font-medium">85%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Physics</span>
                <span className="text-sm font-medium">92%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">English</span>
                <span className="text-sm font-medium">88%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Bus Tracking</h3>
              <MapPin className="h-5 w-5 text-yellow-500" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">En Route</span>
              </div>
              <div className="text-sm text-gray-600">ETA: 15 minutes</div>
              <div className="text-xs text-gray-500">Oak Street & 5th Ave</div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">AI Notes Converter</h3>
              <Volume2 className="h-5 w-5 text-indigo-500" />
            </div>
            <button
              className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-indigo-500 transition-colors">
              <FileText className="h-6 w-6 mx-auto mb-2 text-gray-400" />
              <div className="text-sm text-gray-600">Upload notes</div>
            </button>
          </div>
        </div>
      </div>
    );

    // Parent Dashboard
    const ParentDashboard = () => (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-4">
            <Users className="w-16 h-16 opacity-80" />
            <div>
              <h2 className="text-2xl font-bold">{currentUser.name}</h2>
              <p className="opacity-90">Parent of {currentUser.childName}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Child's Performance</h3>
              <Award className="h-5 w-5 text-yellow-500" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">Mathematics</span>
                <span className="text-sm font-bold text-green-600">85%</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">Physics</span>
                <span className="text-sm font-bold text-green-600">92%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Fee Management</h3>
              <CreditCard className="h-5 w-5 text-blue-500" />
            </div>
            <div className="space-y-4">
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">$2500</div>
                <div className="text-sm text-red-500">Amount Due</div>
              </div>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Pay Now
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Messages</h3>
              <MessageSquare className="h-5 w-5 text-green-500" />
            </div>
            <div className="space-y-3">
              <div className="p-3 border rounded-lg hover:bg-gray-50">
                <div className="font-medium text-sm">Math Progress Update</div>
                <div className="text-xs text-gray-500">From: Ms. Smith</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

    // Teacher Dashboard
    const TeacherDashboard = () => (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-4">
            <GraduationCap className="w-16 h-16 opacity-80" />
            <div>
              <h2 className="text-2xl font-bold">{currentUser.name}</h2>
              <p className="opacity-90">{currentUser.subject} Teacher</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Today's Classes</h3>
              <Calendar className="h-5 w-5 text-blue-500" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="text-sm font-medium text-blue-600">09:00</div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Grade 10-A</div>
                  <div className="text-xs text-gray-500">Quadratic Equations</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Student Performance</h3>
              <BarChart3 className="h-5 w-5 text-green-500" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">Alex Johnson</span>
                <span className="text-sm font-bold">85%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Quick Actions</h3>
              <Bell className="h-5 w-5 text-orange-500" />
            </div>
            <div className="space-y-2">
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center space-x-2 border">
                <Bell className="h-4 w-4 text-blue-500" />
                <span className="text-sm">Send Notification</span>
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center space-x-2 border">
                <Clock className="h-4 w-4 text-green-500" />
                <span className="text-sm">Mark Attendance</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );

    // Notification Panel
    const NotificationPanel = () => (
      <div className="absolute right-0 top-16 w-80 bg-white border shadow-lg rounded-lg z-50">
        <div className="p-4 border-b">
          <h3 className="font-semibold">Notifications</h3>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {notifications.map((notif) => (
            <div key={notif.id} className="p-4 border-b hover:bg-gray-50">
              <div className="text-sm font-medium">{notif.message}</div>
              <div className="text-xs text-gray-500">{notif.time}</div>
            </div>
          ))}
          {notifications.length === 0 && (
            <div className="p-4 text-center text-gray-500">No notifications</div>
          )}
        </div>
      </div>
    );

    // Dashboard Layout
    const DashboardLayout = ({ children }) => (
      <div className="min-h-screen bg-gray-100">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <BookOpen className="h-8 w-8 text-blue-600" />
                <h1 className="text-xl font-bold text-gray-900">SEaaS Platform</h1>
                <span className="text-sm text-gray-500 capitalize">• {userType} Portal</span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="relative">
                  <button onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 text-gray-600 hover:text-gray-900"
                  >
                    <Bell className="h-5 w-5" />
                    {notifications.length > 0 && (
                      <span
                        className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                        {notifications.length}
                      </span>
                    )}
                  </button>
                  {showNotifications &&
                    <NotificationPanel />}
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">{currentUser.name}</span>
                  <button onClick={handleLogout} className="p-2 text-gray-600 hover:text-gray-900">
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        <nav className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-8">
              <button onClick={() => setActiveTab('dashboard')}
                className={`py-4 px-2 border-b-2 text-sm font-medium ${activeTab === 'dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
              >
                <Home className="h-4 w-4 inline mr-2" />
                Dashboard
              </button>
              <button onClick={() => setActiveTab('calendar')}
                className={`py-4 px-2 border-b-2 text-sm font-medium ${activeTab === 'calendar'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
              >
                <Calendar className="h-4 w-4 inline mr-2" />
                Calendar
              </button>
              <button onClick={() => setActiveTab('messages')}
                className={`py-4 px-2 border-b-2 text-sm font-medium ${activeTab === 'messages'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
              >
                <MessageSquare className="h-4 w-4 inline mr-2" />
                Messages
              </button>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'dashboard' && children}

          {activeTab === 'calendar' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h2 className="text-xl font-bold mb-4">Calendar View</h2>
              <div className="text-gray-500">Calendar functionality with events and scheduling.</div>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h2 className="text-xl font-bold mb-4">Messages</h2>
              <div className="text-gray-500">Communication system for all stakeholders.</div>
            </div>
          )}
        </main>
      </div>
    );

    // Main render logic
    if (currentPage === 'home') {
      return
      <HomePage />;
    }

    if (currentPage === 'student-login') {
      return
      <LoginPage type="student" color="from-blue-600 via-blue-700 to-indigo-800" />;
    }

    if (currentPage === 'parent-login') {
      return
      <LoginPage type="parent" color="from-green-600 via-green-700 to-teal-800" />;
    }

    if (currentPage === 'teacher-login') {
      return
      <LoginPage type="teacher" color="from-purple-600 via-purple-700 to-pink-800" />;
    }

    if (currentPage === 'student-dashboard') {
      return (
        <DashboardLayout>
          <StudentDashboard />
        </DashboardLayout>
      );
    }

    if (currentPage === 'parent-dashboard') {
      return (
        <DashboardLayout>
          <ParentDashboard />
        </DashboardLayout>
      );
    }

    if (currentPage === 'teacher-dashboard') {
      return (
        <DashboardLayout>
          <TeacherDashboard />
        </DashboardLayout>
      );
    }

    return
    <HomePage />;
  };

  export default SEaaSPlatform;