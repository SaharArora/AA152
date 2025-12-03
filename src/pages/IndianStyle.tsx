import { motion } from 'framer-motion';
import { courseData } from '../data/courseData';
import StyleSwitcher from '../components/StyleSwitcher';

const IndianStyle = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Colorful Header with Decorative Elements */}
      <header className="bg-gradient-to-r from-purple-700 via-pink-600 to-orange-600 text-white shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-32 h-32 border-4 border-white rounded-full"></div>
          <div className="absolute top-10 right-20 w-24 h-24 border-4 border-yellow-300 rounded-full"></div>
          <div className="absolute bottom-0 left-1/4 w-40 h-40 border-4 border-pink-300 rotate-45"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-purple-900 font-bold text-xl shadow-lg">
                🎓
              </div>
              <div>
                <div className="text-yellow-300 font-bold text-sm mb-1">Welcome to</div>
                <h1 className="text-3xl font-bold">{courseData.code}</h1>
              </div>
            </div>
            <div className="hidden md:block">
              <StyleSwitcher />
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-4 leading-tight max-w-4xl">
            ✨ {courseData.title}
          </h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-yellow-300 font-semibold">
              📅 {courseData.semester}
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-pink-300 font-semibold">
              🏫 {courseData.university}
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-orange-300 font-semibold">
              ⏰ {courseData.meetingTime}
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-purple-300 font-semibold">
              📍 {courseData.location}
            </span>
          </div>
        </div>
        {/* Decorative bottom border */}
        <div className="h-2 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400"></div>
      </header>

      {/* Icon-Heavy Navigation */}
      <nav className="bg-white border-b-4 border-purple-300 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-center gap-8 flex-wrap">
            <a href="#overview" className="flex flex-col items-center gap-1 hover:text-purple-600 transition-colors group">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform shadow-md">
                📖
              </div>
              <span className="text-xs font-semibold">Overview</span>
            </a>
            <a href="#instructors" className="flex flex-col items-center gap-1 hover:text-orange-600 transition-colors group">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform shadow-md">
                👨‍🏫
              </div>
              <span className="text-xs font-semibold">Instructors</span>
            </a>
            <a href="#schedule" className="flex flex-col items-center gap-1 hover:text-green-600 transition-colors group">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform shadow-md">
                📅
              </div>
              <span className="text-xs font-semibold">Schedule</span>
            </a>
            <a href="#assignments" className="flex flex-col items-center gap-1 hover:text-blue-600 transition-colors group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform shadow-md">
                📝
              </div>
              <span className="text-xs font-semibold">Assignments</span>
            </a>
            <a href="#readings" className="flex flex-col items-center gap-1 hover:text-red-600 transition-colors group">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform shadow-md">
                📚
              </div>
              <span className="text-xs font-semibold">Readings</span>
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Course Description - Colorful Border */}
        <motion.section
          id="overview"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-4 border-purple-300">
            <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 px-6 py-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl">📖</span>
                Course Overview
              </h2>
            </div>
            <div className="p-8">
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                {courseData.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-gradient-to-r from-purple-100 to-purple-200 border-2 border-purple-400 rounded-full text-purple-800 font-semibold text-sm">
                  💭 Fantasy & Race
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-pink-100 to-pink-200 border-2 border-pink-400 rounded-full text-pink-800 font-semibold text-sm">
                  📚 Literature
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-200 border-2 border-orange-400 rounded-full text-orange-800 font-semibold text-sm">
                  🎬 Popular Culture
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-emerald-100 to-emerald-200 border-2 border-emerald-400 rounded-full text-emerald-800 font-semibold text-sm">
                  🎭 Performance
                </span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Instructors - Vibrant Cards */}
        <motion.section
          id="instructors"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-4 border-orange-300">
            <div className="bg-gradient-to-r from-orange-600 via-yellow-600 to-orange-600 px-6 py-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl">👨‍🏫</span>
                Meet Your Instructors
              </h2>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {courseData.instructors.map((instructor, index) => {
                const gradients = [
                  'from-purple-500 to-pink-500',
                  'from-blue-500 to-indigo-500',
                  'from-green-500 to-emerald-500'
                ];
                const borderColors = ['border-purple-400', 'border-blue-400', 'border-green-400'];
                return (
                  <div
                    key={index}
                    className={`bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border-4 ${borderColors[index]} shadow-md hover:shadow-xl transition-shadow`}
                  >
                    <div className={`w-20 h-20 bg-gradient-to-br ${gradients[index]} rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold shadow-lg`}>
                      {instructor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <h3 className="text-xl font-bold text-center mb-2 text-gray-800">
                      {instructor.name}
                    </h3>
                    <p className="text-center text-purple-600 font-semibold mb-3 text-sm">
                      {instructor.role}
                    </p>
                    <div className="text-center">
                      <a
                        href={`mailto:${instructor.email}`}
                        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm"
                      >
                        <span className="text-lg">📧</span>
                        {instructor.email}
                      </a>
                    </div>
                    {instructor.sections && (
                      <div className="mt-3 bg-orange-50 border-2 border-orange-200 rounded-lg p-3">
                        <p className="text-xs text-gray-700 text-center font-medium">
                          {instructor.sections}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Course Schedule - Color-coded weeks */}
        <motion.section
          id="schedule"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-4 border-green-300">
            <div className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 px-6 py-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl">📅</span>
                Weekly Schedule
              </h2>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {courseData.schedule.map((week, index) => {
                const colors = [
                  { bg: 'from-purple-100 to-purple-200', border: 'border-purple-400', badge: 'bg-purple-600' },
                  { bg: 'from-blue-100 to-blue-200', border: 'border-blue-400', badge: 'bg-blue-600' },
                  { bg: 'from-green-100 to-green-200', border: 'border-green-400', badge: 'bg-green-600' },
                  { bg: 'from-yellow-100 to-yellow-200', border: 'border-yellow-400', badge: 'bg-yellow-600' },
                  { bg: 'from-orange-100 to-orange-200', border: 'border-orange-400', badge: 'bg-orange-600' },
                  { bg: 'from-red-100 to-red-200', border: 'border-red-400', badge: 'bg-red-600' },
                  { bg: 'from-pink-100 to-pink-200', border: 'border-pink-400', badge: 'bg-pink-600' },
                  { bg: 'from-indigo-100 to-indigo-200', border: 'border-indigo-400', badge: 'bg-indigo-600' },
                  { bg: 'from-teal-100 to-teal-200', border: 'border-teal-400', badge: 'bg-teal-600' },
                  { bg: 'from-rose-100 to-rose-200', border: 'border-rose-400', badge: 'bg-rose-600' }
                ];
                const color = colors[index % colors.length];
                return (
                  <div
                    key={index}
                    className={`bg-gradient-to-br ${color.bg} rounded-xl p-5 border-4 ${color.border} shadow-md hover:shadow-lg transition-shadow`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`${color.badge} text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-md`}>
                        {week.number}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 leading-tight">
                          {week.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Assignments - Expressive Layout */}
        <motion.section
          id="assignments"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-4 border-blue-300">
            <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl">📝</span>
                Assignments & Grading
              </h2>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courseData.assignments.map((assignment, index) => {
                const gradients = [
                  { bg: 'from-purple-500 to-pink-500', light: 'from-purple-50 to-pink-50', border: 'border-purple-400' },
                  { bg: 'from-blue-500 to-cyan-500', light: 'from-blue-50 to-cyan-50', border: 'border-blue-400' },
                  { bg: 'from-green-500 to-emerald-500', light: 'from-green-50 to-emerald-50', border: 'border-green-400' },
                  { bg: 'from-orange-500 to-yellow-500', light: 'from-orange-50 to-yellow-50', border: 'border-orange-400' },
                  { bg: 'from-red-500 to-pink-500', light: 'from-red-50 to-pink-50', border: 'border-red-400' },
                  { bg: 'from-indigo-500 to-purple-500', light: 'from-indigo-50 to-purple-50', border: 'border-indigo-400' }
                ];
                const gradient = gradients[index % gradients.length];
                return (
                  <div
                    key={index}
                    className={`bg-gradient-to-br ${gradient.light} rounded-xl overflow-hidden border-4 ${gradient.border} shadow-md hover:shadow-xl transition-shadow`}
                  >
                    <div className={`bg-gradient-to-r ${gradient.bg} px-4 py-6 text-white text-center`}>
                      <div className="text-5xl font-bold mb-2">{assignment.percentage}%</div>
                      <div className="text-sm font-semibold opacity-90">Weight</div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-gray-800 mb-2 text-center leading-tight">
                        {assignment.name}
                      </h3>
                      {assignment.description && (
                        <p className="text-sm text-gray-600 text-center">
                          {assignment.description}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Required Readings - Book Style Cards */}
        <motion.section
          id="readings"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-4 border-red-300">
            <div className="bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 px-6 py-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl">📚</span>
                Required Readings
              </h2>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {courseData.readings.map((reading, index) => {
                const bookColors = [
                  'from-purple-600 to-purple-800',
                  'from-blue-600 to-blue-800',
                  'from-green-600 to-green-800',
                  'from-orange-600 to-orange-800',
                  'from-red-600 to-red-800'
                ];
                return (
                  <div key={index} className="group">
                    <div className={`bg-gradient-to-br ${bookColors[index % bookColors.length]} rounded-lg p-6 shadow-lg hover:shadow-2xl transition-all h-64 flex items-center justify-center text-center relative overflow-hidden group-hover:scale-105 transform duration-300`}>
                      <div className="absolute inset-0 bg-black/20"></div>
                      <div className="relative z-10">
                        <div className="text-white text-6xl mb-4">📖</div>
                        <h3 className="text-white font-bold text-lg leading-tight px-2">
                          {reading.title}
                        </h3>
                      </div>
                    </div>
                    <div className="mt-3 text-center">
                      <p className="font-semibold text-gray-800">{reading.title}</p>
                      <p className="text-sm text-gray-600">{reading.author}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.section>
      </div>

      {/* Festive Footer */}
      <footer className="bg-gradient-to-r from-purple-700 via-pink-700 to-orange-700 text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-32 h-32 border-4 border-yellow-300 rounded-full"></div>
          <div className="absolute bottom-0 right-1/4 w-40 h-40 border-4 border-pink-300 rotate-45"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="text-5xl mb-4">✨ 🌟 ✨</div>
          <h3 className="text-2xl font-bold mb-2">{courseData.university}</h3>
          <p className="text-lg mb-4">{courseData.semester} • {courseData.location}</p>
          <div className="border-t-2 border-white/30 my-6"></div>
          <p className="text-sm opacity-90">
            An exploration of Asian American literature and popular culture through the lens of fantasy and race
          </p>
          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm border-2 border-yellow-300">
              📚 Literature
            </span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm border-2 border-pink-300">
              🎬 Media
            </span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm border-2 border-orange-300">
              🎭 Culture
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default IndianStyle;
