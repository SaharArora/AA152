import { useState } from 'react';
import { motion } from 'framer-motion';
import { courseData } from '../data/courseData';
import StyleSwitcher from '../components/StyleSwitcher';

const TaiwaneseStyle = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>('overview');

  // Soft pastel colors with subtle warmth (can be used for future enhancements)
  // const colors = {
  //   primary: '#8B7BA8', // Soft purple (taro bubble tea inspired)
  //   secondary: '#F4A896', // Peachy coral
  //   accent: '#A8DADC', // Soft teal
  //   warm: '#FFE5D9', // Warm cream
  //   green: '#B8D4B8' // Soft green (matcha inspired)
  // };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-teal-50">
      {/* Header - Clean but Warmer than Western */}
      <header className="bg-white/80 backdrop-blur-md border-b border-purple-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-teal-400 rounded-2xl flex items-center justify-center text-white shadow-md">
                <span className="font-bold text-lg">{courseData.code.split(' ')[1]}</span>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Course Code</div>
                <h1 className="text-xl font-semibold text-gray-800">{courseData.code}</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex gap-3 text-sm">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'overview' ? null : 'overview')}
                  className="px-4 py-2 rounded-lg hover:bg-purple-50 transition-colors text-gray-700"
                >
                  📖 Overview
                </button>
                <button
                  onClick={() => setExpandedSection(expandedSection === 'schedule' ? null : 'schedule')}
                  className="px-4 py-2 rounded-lg hover:bg-teal-50 transition-colors text-gray-700"
                >
                  📅 Schedule
                </button>
                <button
                  onClick={() => setExpandedSection(expandedSection === 'info' ? null : 'info')}
                  className="px-4 py-2 rounded-lg hover:bg-pink-50 transition-colors text-gray-700"
                >
                  ℹ️ Info
                </button>
              </div>
              <StyleSwitcher />
            </div>
          </div>
        </div>
      </header>

      {/* Hero - Balanced Spacing */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg p-10 border border-purple-100"
        >
          <div className="flex items-start justify-between mb-8">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 leading-tight">
                {courseData.title}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 border border-purple-200">
                  <div className="text-xs text-purple-600 font-semibold mb-1">🏫 University</div>
                  <div className="text-sm text-gray-700 font-medium">UW-Madison</div>
                </div>
                <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-4 border border-teal-200">
                  <div className="text-xs text-teal-600 font-semibold mb-1">📅 Semester</div>
                  <div className="text-sm text-gray-700 font-medium">{courseData.semester}</div>
                </div>
                <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-4 border border-pink-200">
                  <div className="text-xs text-pink-600 font-semibold mb-1">⏰ Time</div>
                  <div className="text-sm text-gray-700 font-medium">{courseData.meetingTime}</div>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-4 border border-amber-200">
                  <div className="text-xs text-amber-600 font-semibold mb-1">📍 Location</div>
                  <div className="text-sm text-gray-700 font-medium">{courseData.location}</div>
                </div>
              </div>
            </div>
            {/* Playful bubble element (bubble tea inspired) */}
            <div className="hidden lg:flex flex-col gap-2 ml-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-300 to-purple-400 rounded-full shadow-md"></div>
              <div className="w-12 h-12 bg-gradient-to-br from-teal-300 to-teal-400 rounded-full shadow-md ml-4"></div>
              <div className="w-8 h-8 bg-gradient-to-br from-pink-300 to-pink-400 rounded-full shadow-md"></div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main Content - Structured Grid */}
      <div className="max-w-6xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Primary Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Description */}
            <motion.div
              id="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-md p-8 border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl flex items-center justify-center text-white">
                  📖
                </div>
                <h3 className="text-xl font-bold text-gray-800">Course Overview</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                {courseData.description}
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                  Literature
                </span>
                <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium">
                  Pop Culture
                </span>
                <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm font-medium">
                  Race Studies
                </span>
                <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
                  Asian American
                </span>
              </div>
            </motion.div>

            {/* Schedule */}
            <motion.div
              id="schedule"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-md p-8 border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-500 rounded-xl flex items-center justify-center text-white">
                  📅
                </div>
                <h3 className="text-xl font-bold text-gray-800">Weekly Schedule</h3>
              </div>
              <div className="space-y-3">
                {courseData.schedule.map((week, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border border-gray-200 hover:border-teal-300 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-200 rounded-lg flex items-center justify-center flex-shrink-0 border border-teal-300">
                        <span className="text-sm font-bold text-teal-700">{week.number}</span>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 mb-1">Week {week.number}</div>
                        <p className="text-sm text-gray-800 font-medium leading-relaxed">
                          {week.title}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Readings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-md p-8 border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-pink-500 rounded-xl flex items-center justify-center text-white">
                  📚
                </div>
                <h3 className="text-xl font-bold text-gray-800">Required Readings</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {courseData.readings.map((reading, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-3xl">📖</div>
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-gray-800 mb-1 leading-tight">
                          {reading.title}
                        </h4>
                        <p className="text-xs text-gray-600">{reading.author}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Sidebar Info */}
          <div className="space-y-6">
            {/* Instructors */}
            <motion.div
              id="instructors"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-md p-6 border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl flex items-center justify-center text-white">
                  👨‍🏫
                </div>
                <h3 className="text-lg font-bold text-gray-800">Instructors</h3>
              </div>
              <div className="space-y-4">
                {courseData.instructors.map((instructor, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-xl p-4 border border-purple-100"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-300 to-teal-300 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {instructor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-gray-800">
                          {instructor.name}
                        </h4>
                        <p className="text-xs text-gray-600">{instructor.role}</p>
                      </div>
                    </div>
                    <a
                      href={`mailto:${instructor.email}`}
                      className="text-xs text-blue-600 hover:text-blue-700 block"
                    >
                      📧 {instructor.email}
                    </a>
                    {instructor.sections && (
                      <div className="mt-3 pt-3 border-t border-purple-200">
                        <p className="text-xs text-gray-600">{instructor.sections}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Assignments */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-md p-6 border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-500 rounded-xl flex items-center justify-center text-white">
                  📝
                </div>
                <h3 className="text-lg font-bold text-gray-800">Grading</h3>
              </div>
              <div className="space-y-3">
                {courseData.assignments.map((assignment, index) => {
                  const bgColors = [
                    'from-purple-50 to-purple-100',
                    'from-teal-50 to-teal-100',
                    'from-pink-50 to-pink-100',
                    'from-amber-50 to-amber-100',
                    'from-green-50 to-green-100',
                    'from-blue-50 to-blue-100'
                  ];
                  const borderColors = [
                    'border-purple-200',
                    'border-teal-200',
                    'border-pink-200',
                    'border-amber-200',
                    'border-green-200',
                    'border-blue-200'
                  ];
                  return (
                    <div
                      key={index}
                      className={`bg-gradient-to-br ${bgColors[index]} rounded-xl p-4 border ${borderColors[index]}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl font-bold text-gray-700">
                          {assignment.percentage}%
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-gray-800 leading-tight mb-1">
                        {assignment.name}
                      </h4>
                      {assignment.description && (
                        <p className="text-xs text-gray-600">{assignment.description}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Quick Info - Night Market Aesthetic */}
            <div className="bg-gradient-to-br from-purple-500 via-teal-500 to-pink-500 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span>🌟</span>
                Quick Info
              </h3>
              <div className="space-y-3 text-sm">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                  <div className="font-semibold mb-1">🎯 Format</div>
                  <div className="text-xs opacity-90">Interactive lectures & discussions</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                  <div className="font-semibold mb-1">🎨 Final Project</div>
                  <div className="text-xs opacity-90">Creative work + statement (20%)</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                  <div className="font-semibold mb-1">📖 Books</div>
                  <div className="text-xs opacity-90">{courseData.readings.length} required texts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - Tech-forward but Humanistic */}
      <footer className="bg-gradient-to-r from-purple-600 via-teal-600 to-pink-600 text-white py-10 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-3 mb-4">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white/70 rounded-full"></div>
            <div className="w-2 h-2 bg-white/40 rounded-full"></div>
          </div>
          <h3 className="text-xl font-bold mb-2">{courseData.university}</h3>
          <p className="text-sm opacity-90 mb-4">
            {courseData.semester} • {courseData.location}
          </p>
          <div className="text-xs opacity-75">
            Exploring Asian American culture through literature and popular media
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TaiwaneseStyle;
