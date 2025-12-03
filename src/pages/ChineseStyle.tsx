import { motion } from 'framer-motion';
import { courseData } from '../data/courseData';
import StyleSwitcher from '../components/StyleSwitcher';

const ChineseStyle = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      {/* Dense Top Navigation - Everything Visible */}
      <nav className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div className="font-bold text-xl">🎓 {courseData.code}</div>
              <div className="hidden md:flex gap-4 text-sm">
                <a href="#overview" className="hover:text-yellow-300 transition-colors">📖 课程概述</a>
                <a href="#instructors" className="hover:text-yellow-300 transition-colors">👨‍🏫 教师</a>
                <a href="#schedule" className="hover:text-yellow-300 transition-colors">📅 课程表</a>
                <a href="#assignments" className="hover:text-yellow-300 transition-colors">📝 作业</a>
                <a href="#readings" className="hover:text-yellow-300 transition-colors">📚 阅读材料</a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-yellow-400 text-red-800 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                🔥 HOT!
              </span>
              <span className="bg-white text-red-600 px-3 py-1 rounded-full text-xs font-bold">
                Fall 2025
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar + Bottom Navigation (always visible) */}
      <div className="fixed right-4 top-24 z-40 bg-white rounded-lg shadow-xl p-4 w-64 border-2 border-red-500 hidden lg:block">
        <div className="border-2 border-dashed border-red-300 rounded p-3 mb-3 bg-red-50">
          <p className="text-center text-red-600 font-bold text-sm mb-2">🎊 特别优惠</p>
          <p className="text-xs text-center">Register Now!</p>
        </div>
        <StyleSwitcher />
        <div className="mt-4 space-y-2">
          {courseData.instructors.map((instructor, i) => (
            <div key={i} className="text-xs bg-gradient-to-r from-red-50 to-orange-50 p-2 rounded border border-red-200">
              <div className="font-bold text-red-700">✨ {instructor.name}</div>
              <div className="text-gray-600">{instructor.email}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Promotional Banner - Animated */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-white py-2 text-center font-bold text-sm"
      >
        <motion.span
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          🌟 Limited Enrollment! Register Today! 🌟
        </motion.span>
      </motion.div>

      {/* Main Content - Grid Packed */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Hero Section - Information Dense */}
        <div className="bg-gradient-to-br from-red-600 via-red-500 to-orange-600 rounded-2xl p-8 mb-6 text-white shadow-2xl border-4 border-yellow-400 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400 rounded-full -mr-16 -mt-16 opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-orange-400 rounded-full -ml-12 -mb-12 opacity-20"></div>
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="inline-block bg-yellow-400 text-red-800 px-4 py-1 rounded-full text-sm font-bold mb-3">
                  🎯 {courseData.code}
                </div>
                <h1 className="text-4xl font-bold mb-4 leading-tight">
                  {courseData.title}
                </h1>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-yellow-300 font-bold">🏫 University</div>
                    <div className="text-xs mt-1">{courseData.university}</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-yellow-300 font-bold">📅 Semester</div>
                    <div className="text-xs mt-1">{courseData.semester}</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-yellow-300 font-bold">⏰ Time</div>
                    <div className="text-xs mt-1">{courseData.meetingTime}</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-yellow-300 font-bold">📍 Location</div>
                    <div className="text-xs mt-1">{courseData.location}</div>
                  </div>
                </div>
              </div>
              <div className="bg-yellow-400 text-red-800 rounded-full w-20 h-20 flex items-center justify-center font-bold text-3xl shadow-lg ml-4">
                88
              </div>
            </div>
          </div>
        </div>

        {/* Multi-column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {/* Course Description */}
          <div id="overview" className="lg:col-span-2 bg-white rounded-xl p-6 shadow-lg border-2 border-red-200">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-red-600 text-white px-3 py-1 rounded text-sm font-bold">📖 课程介绍</span>
              <span className="bg-yellow-400 text-red-800 px-2 py-1 rounded text-xs font-bold">NEW!</span>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">{courseData.description}</p>
            <div className="flex gap-2 flex-wrap">
              <span className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs border border-red-200">
                #AsianAmerican
              </span>
              <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-xs border border-orange-200">
                #Literature
              </span>
              <span className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-xs border border-yellow-200">
                #PopCulture
              </span>
              <span className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs border border-red-200">
                #RaceStudies
              </span>
            </div>
          </div>

          {/* Quick Info Box */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 shadow-lg border-2 border-yellow-400">
            <div className="text-center mb-4">
              <div className="inline-block bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                ⭐ 课程亮点 ⭐
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3 border-l-4 border-red-500">
                <div className="text-red-600 font-bold text-sm">🎬 Popular Culture</div>
                <div className="text-xs text-gray-600">Explore media & literature</div>
              </div>
              <div className="bg-white rounded-lg p-3 border-l-4 border-orange-500">
                <div className="text-orange-600 font-bold text-sm">🎨 Creative Project</div>
                <div className="text-xs text-gray-600">Express your vision</div>
              </div>
              <div className="bg-white rounded-lg p-3 border-l-4 border-yellow-600">
                <div className="text-yellow-700 font-bold text-sm">💯 Engaging Format</div>
                <div className="text-xs text-gray-600">Interactive learning</div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructors - Grid with Photos Placeholder */}
        <div id="instructors" className="bg-white rounded-xl p-6 shadow-lg border-2 border-orange-200 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-orange-600 text-white px-3 py-1 rounded text-sm font-bold">👨‍🏫 教师团队</span>
            <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold">⭐⭐⭐⭐⭐</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {courseData.instructors.map((instructor, index) => (
              <div key={index} className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-4 border-2 border-red-200">
                <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-orange-400 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold">
                  {instructor.name.charAt(0)}
                </div>
                <h3 className="font-bold text-center mb-1 text-red-800">{instructor.name}</h3>
                <p className="text-xs text-center text-gray-600 mb-2">{instructor.role}</p>
                <div className="text-center">
                  <a href={`mailto:${instructor.email}`} className="text-xs text-blue-600 hover:text-blue-800">
                    📧 {instructor.email}
                  </a>
                </div>
                {instructor.sections && (
                  <div className="mt-2 text-xs text-center text-gray-500 bg-white rounded p-2">
                    {instructor.sections}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Schedule - Compact Grid */}
        <div id="schedule" className="bg-white rounded-xl p-6 shadow-lg border-2 border-red-200 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-red-600 text-white px-3 py-1 rounded text-sm font-bold">📅 课程安排</span>
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-2 py-1 rounded text-xs font-bold animate-pulse">
              10 Weeks!
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {courseData.schedule.map((week, index) => (
              <div key={index} className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4 border-l-4 border-red-500 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                    {week.number}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-800 leading-tight">{week.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assignments - Colorful Cards */}
        <div id="assignments" className="bg-white rounded-xl p-6 shadow-lg border-2 border-yellow-300 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-yellow-600 text-white px-3 py-1 rounded text-sm font-bold">📝 评分标准</span>
            <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold">Total: 100%</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {courseData.assignments.map((assignment, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 rounded-lg p-4 border-2 border-yellow-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-red-600 text-white px-3 py-1 rounded-bl-lg font-bold text-lg">
                  {assignment.percentage}%
                </div>
                <div className="pr-12">
                  <h3 className="font-bold text-sm mb-1 text-gray-800">{assignment.name}</h3>
                  {assignment.description && (
                    <p className="text-xs text-gray-600">{assignment.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Readings - Promotional Style */}
        <div id="readings" className="bg-white rounded-xl p-6 shadow-lg border-2 border-orange-200 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-orange-600 text-white px-3 py-1 rounded text-sm font-bold">📚 必读书目</span>
            <span className="bg-yellow-400 text-orange-800 px-2 py-1 rounded text-xs font-bold">
              {courseData.readings.length} Books
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {courseData.readings.map((reading, index) => (
              <div key={index} className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-4 border-2 border-orange-200 hover:shadow-lg transition-shadow">
                <div className="w-full h-32 bg-gradient-to-br from-red-400 to-orange-400 rounded-lg mb-3 flex items-center justify-center text-white font-bold text-center px-2">
                  <span className="text-sm leading-tight">{reading.title}</span>
                </div>
                <p className="text-xs font-bold text-center text-gray-700 mb-1">{reading.title}</p>
                <p className="text-xs text-center text-gray-500">{reading.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 text-white py-3 px-4 shadow-2xl lg:hidden z-50">
        <div className="flex justify-around items-center text-xs">
          <a href="#overview" className="flex flex-col items-center">
            <span className="text-lg mb-1">📖</span>
            <span>Overview</span>
          </a>
          <a href="#schedule" className="flex flex-col items-center">
            <span className="text-lg mb-1">📅</span>
            <span>Schedule</span>
          </a>
          <a href="#assignments" className="flex flex-col items-center">
            <span className="text-lg mb-1">📝</span>
            <span>Assignments</span>
          </a>
          <a href="#readings" className="flex flex-col items-center">
            <span className="text-lg mb-1">📚</span>
            <span>Readings</span>
          </a>
        </div>
      </div>

      {/* Footer with prosperity elements */}
      <footer className="bg-gradient-to-r from-red-800 via-red-700 to-orange-700 text-white py-8 mt-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-yellow-400 text-3xl mb-3">🎊 🎉 🎊</div>
          <p className="font-bold mb-2">{courseData.university}</p>
          <p className="text-sm opacity-90">{courseData.semester} • {courseData.location}</p>
          <div className="mt-4 text-yellow-400">
            <p className="text-xs">吉祥如意 • Good Fortune & Success • 学业进步</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ChineseStyle;
