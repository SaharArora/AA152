import { useState } from 'react';
import { motion } from 'framer-motion';
import { courseData } from '../data/courseData';
import StyleSwitcher from '../components/StyleSwitcher';

const JapaneseStyle = () => {
  const [hoveredWeek, setHoveredWeek] = useState<number | null>(null);

  // Autumn colors for Fall 2025 semester (can be used for future enhancements)
  // const seasonalAccent = {
  //   primary: '#C41E3A', // Autumn red (momiji)
  //   secondary: '#F39C12', // Autumn gold
  //   light: '#FFF5E6' // Soft autumn cream
  // };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Precise Header with Seasonal Accent */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Seasonal icon - autumn leaf */}
              <div className="w-12 h-12 flex items-center justify-center">
                <span className="text-3xl">🍁</span>
              </div>
              <div>
                <div className="text-xs text-gray-500 tracking-wider uppercase mb-1">
                  Course Code
                </div>
                <h1 className="text-2xl font-medium text-gray-900">{courseData.code}</h1>
              </div>
            </div>
            <div className="hidden md:block">
              <StyleSwitcher />
            </div>
          </div>
        </div>
        {/* Seasonal accent line */}
        <div className="h-1 bg-gradient-to-r from-transparent via-red-700 to-transparent"></div>
      </header>

      {/* Minimal Navigation with Icons */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex justify-center gap-12 py-4">
            {[
              { href: '#overview', icon: '📖', label: 'Overview' },
              { href: '#instructors', icon: '👨‍🏫', label: 'Instructors' },
              { href: '#schedule', icon: '📅', label: 'Schedule' },
              { href: '#assignments', icon: '📝', label: 'Assignments' },
              { href: '#readings', icon: '📚', label: 'Readings' }
            ].map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="group flex flex-col items-center gap-2 hover:text-red-700 transition-colors"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <span className="text-xs font-medium text-gray-600 group-hover:text-red-700">
                  {item.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* Hero - Clean with Perfect Spacing */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-8 leading-tight">
              {courseData.title}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="border-l-2 border-red-700 pl-4">
                <div className="text-xs text-gray-500 mb-1 tracking-wide">SEMESTER</div>
                <div className="text-sm font-medium text-gray-900">{courseData.semester}</div>
              </div>
              <div className="border-l-2 border-gray-300 pl-4">
                <div className="text-xs text-gray-500 mb-1 tracking-wide">TIME</div>
                <div className="text-sm font-medium text-gray-900">{courseData.meetingTime}</div>
              </div>
              <div className="border-l-2 border-gray-300 pl-4">
                <div className="text-xs text-gray-500 mb-1 tracking-wide">LOCATION</div>
                <div className="text-sm font-medium text-gray-900">{courseData.location}</div>
              </div>
              <div className="border-l-2 border-gray-300 pl-4">
                <div className="text-xs text-gray-500 mb-1 tracking-wide">UNIVERSITY</div>
                <div className="text-sm font-medium text-gray-900">UW-Madison</div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Course Description - Balanced Asymmetry */}
        <motion.section
          id="overview"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="border-l-4 border-red-700 px-12 py-10">
              <h3 className="text-xs text-gray-500 tracking-widest uppercase mb-4">
                Course Overview
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                {courseData.description}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Instructors - Perfect Grid */}
        <motion.section
          id="instructors"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-xs text-gray-500 tracking-widest uppercase mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-red-700"></span>
            Instructors
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courseData.instructors.map((instructor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl text-gray-600">
                    {instructor.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h4 className="text-base font-medium text-gray-900 text-center mb-2">
                  {instructor.name}
                </h4>
                <p className="text-xs text-gray-500 text-center mb-4 tracking-wide">
                  {instructor.role.toUpperCase()}
                </p>
                <div className="text-center">
                  <a
                    href={`mailto:${instructor.email}`}
                    className="text-sm text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    {instructor.email}
                  </a>
                </div>
                {instructor.sections && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-600 text-center leading-relaxed">
                      {instructor.sections}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Schedule - Clean Cards with Micro-interactions */}
        <motion.section
          id="schedule"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-xs text-gray-500 tracking-widest uppercase mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-red-700"></span>
            Course Schedule
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courseData.schedule.map((week, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                onHoverStart={() => setHoveredWeek(week.number)}
                onHoverEnd={() => setHoveredWeek(null)}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:border-red-300 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 border ${
                    hoveredWeek === week.number ? 'border-red-700 bg-red-50' : 'border-gray-300'
                  } rounded-full flex items-center justify-center flex-shrink-0 transition-all`}>
                    <span className={`text-sm font-medium ${
                      hoveredWeek === week.number ? 'text-red-700' : 'text-gray-600'
                    }`}>
                      {week.number}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-gray-500 mb-1 tracking-wide">WEEK {week.number}</div>
                    <p className="text-sm text-gray-900 leading-relaxed">{week.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Assignments - Precise Layout */}
        <motion.section
          id="assignments"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-xs text-gray-500 tracking-widest uppercase mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-red-700"></span>
            Assignments & Grading
          </h3>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {courseData.assignments.map((assignment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-100 last:border-0 px-8 py-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-base font-medium text-gray-900 mb-1">
                      {assignment.name}
                    </h4>
                    {assignment.description && (
                      <p className="text-sm text-gray-500">{assignment.description}</p>
                    )}
                  </div>
                  <div className="ml-8 flex items-center gap-2">
                    <span className="text-3xl font-light text-gray-400">
                      {assignment.percentage}
                    </span>
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Readings - Clean Grid */}
        <motion.section
          id="readings"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-xs text-gray-500 tracking-widest uppercase mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-red-700"></span>
            Required Readings
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {courseData.readings.map((reading, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-48 flex flex-col justify-between hover:shadow-md transition-all">
                  <div className="text-center text-4xl mb-4 group-hover:scale-110 transition-transform">
                    📖
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 text-center mb-2 leading-tight">
                      {reading.title}
                    </h4>
                    <p className="text-xs text-gray-500 text-center">{reading.author}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Minimal Footer with Seasonal Element */}
      <footer className="border-t border-gray-200 bg-white py-12">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex items-center justify-center gap-8 mb-6">
            <span className="text-2xl">🍁</span>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-red-700 to-transparent"></div>
            <span className="text-2xl">🍂</span>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">
              {courseData.university}
            </p>
            <p className="text-xs text-gray-500">
              {courseData.semester} • {courseData.location}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default JapaneseStyle;
