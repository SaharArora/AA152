import { motion } from 'framer-motion';
import { courseData } from '../data/courseData';
import StyleSwitcher from '../components/StyleSwitcher';

const HybridStyle = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Clean Primary Navigation (American/Japanese) */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="text-xl font-semibold text-gray-900">{courseData.code}</div>
              <div className="hidden md:flex gap-6 text-sm">
                <a href="#overview" className="text-gray-600 hover:text-gray-900 transition-colors">Overview</a>
                <a href="#instructors" className="text-gray-600 hover:text-gray-900 transition-colors">Instructors</a>
                <a href="#schedule" className="text-gray-600 hover:text-gray-900 transition-colors">Schedule</a>
                <a href="#assignments" className="text-gray-600 hover:text-gray-900 transition-colors">Assignments</a>
              </div>
            </div>
            <StyleSwitcher />
          </div>
        </div>
      </nav>

      {/* Minimalist Hero (American) */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-5xl font-light text-gray-900 mb-8 leading-tight">
            {courseData.title}
          </h1>
          <div className="flex flex-wrap gap-4 text-gray-600">
            <span className="px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200">
              {courseData.semester}
            </span>
            <span className="px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200">
              {courseData.meetingTime}
            </span>
            <span className="px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200">
              {courseData.location}
            </span>
          </div>
        </motion.div>
      </section>

      {/* Quick Access Icons (Chinese/Indian) */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-center gap-8 flex-wrap">
            {[
              { icon: '📖', label: 'Course Info', color: 'from-blue-500 to-indigo-500' },
              { icon: '👨‍🏫', label: 'Instructors', color: 'from-purple-500 to-pink-500' },
              { icon: '📅', label: 'Schedule', color: 'from-green-500 to-emerald-500' },
              { icon: '📝', label: 'Assignments', color: 'from-orange-500 to-red-500' },
              { icon: '📚', label: 'Readings', color: 'from-teal-500 to-cyan-500' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white text-2xl shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all`}>
                  {item.icon}
                </div>
                <span className="text-xs text-gray-600 font-medium">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Course Description - Spacious but Accessible (American + Taiwanese) */}
        <motion.section
          id="overview"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl shadow-md p-12 border border-gray-200">
            <h2 className="text-3xl font-semibold text-gray-900 mb-6">Course Overview</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {courseData.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-200">
                Asian American Studies
              </span>
              <span className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium border border-purple-200">
                Literature & Media
              </span>
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
                Cultural Analysis
              </span>
            </div>
          </div>
        </motion.section>

        {/* Dense Feature Grid (Chinese) + Organized Cards (Japanese) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Instructors - Expressive Cards (Indian) */}
          <motion.section
            id="instructors"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Instructors</h2>
            <div className="space-y-4">
              {courseData.instructors.map((instructor, index) => {
                const gradients = [
                  'from-blue-500 to-indigo-500',
                  'from-purple-500 to-pink-500',
                  'from-green-500 to-teal-500'
                ];
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${gradients[index % 3]} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 shadow-md`}>
                        {instructor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{instructor.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{instructor.role}</p>
                        <a href={`mailto:${instructor.email}`} className="text-sm text-blue-600 hover:text-blue-700">
                          {instructor.email}
                        </a>
                        {instructor.sections && (
                          <p className="text-xs text-gray-500 mt-2 pt-2 border-t border-gray-100">
                            {instructor.sections}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

          {/* Schedule - Balanced Density (Taiwanese + Japanese) */}
          <motion.section
            id="schedule"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Course Schedule</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courseData.schedule.map((week, index) => {
                const colors = [
                  { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-700' },
                  { bg: 'bg-purple-50', border: 'border-purple-300', text: 'text-purple-700' },
                  { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-700' },
                  { bg: 'bg-orange-50', border: 'border-orange-300', text: 'text-orange-700' },
                  { bg: 'bg-pink-50', border: 'border-pink-300', text: 'text-pink-700' },
                  { bg: 'bg-teal-50', border: 'border-teal-300', text: 'text-teal-700' },
                  { bg: 'bg-indigo-50', border: 'border-indigo-300', text: 'text-indigo-700' },
                  { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-700' },
                  { bg: 'bg-cyan-50', border: 'border-cyan-300', text: 'text-cyan-700' },
                  { bg: 'bg-violet-50', border: 'border-violet-300', text: 'text-violet-700' }
                ];
                const color = colors[index % colors.length];
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className={`${color.bg} rounded-xl p-5 border-2 ${color.border} hover:shadow-md transition-shadow`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 ${color.bg} border-2 ${color.border} rounded-lg flex items-center justify-center ${color.text} font-bold flex-shrink-0`}>
                        {week.number}
                      </div>
                      <div className="flex-1">
                        <div className={`text-xs ${color.text} font-semibold mb-1`}>WEEK {week.number}</div>
                        <p className="text-sm text-gray-800 font-medium leading-tight">{week.title}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>
        </div>

        {/* Assignments - Clean Layout with Visual Interest (American + Indian) */}
        <motion.section
          id="assignments"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Assignments & Grading</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseData.assignments.map((assignment, index) => {
              const gradients = [
                { bg: 'from-blue-500 to-indigo-600', light: 'from-blue-50 to-indigo-50' },
                { bg: 'from-purple-500 to-pink-600', light: 'from-purple-50 to-pink-50' },
                { bg: 'from-green-500 to-emerald-600', light: 'from-green-50 to-emerald-50' },
                { bg: 'from-orange-500 to-red-600', light: 'from-orange-50 to-red-50' },
                { bg: 'from-teal-500 to-cyan-600', light: 'from-teal-50 to-cyan-50' },
                { bg: 'from-pink-500 to-rose-600', light: 'from-pink-50 to-rose-50' }
              ];
              const gradient = gradients[index % gradients.length];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
                >
                  <div className={`bg-gradient-to-br ${gradient.bg} px-6 py-8 text-white text-center`}>
                    <div className="text-4xl font-bold mb-1">{assignment.percentage}%</div>
                    <div className="text-sm opacity-90">of final grade</div>
                  </div>
                  <div className={`bg-gradient-to-br ${gradient.light} p-6`}>
                    <h3 className="font-semibold text-gray-900 mb-2 leading-tight">
                      {assignment.name}
                    </h3>
                    {assignment.description && (
                      <p className="text-sm text-gray-600">{assignment.description}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Readings - Visual Grid (Chinese) + Clean Cards (Japanese) */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Required Readings</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {courseData.readings.map((reading, index) => {
              const bookGradients = [
                'from-blue-600 to-blue-800',
                'from-purple-600 to-purple-800',
                'from-green-600 to-green-800',
                'from-orange-600 to-orange-800',
                'from-red-600 to-red-800'
              ];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className={`bg-gradient-to-br ${bookGradients[index % bookGradients.length]} rounded-lg p-6 shadow-lg h-56 flex items-center justify-center text-center group-hover:shadow-xl group-hover:scale-105 transition-all`}>
                    <div className="text-white">
                      <div className="text-5xl mb-3">📖</div>
                      <h3 className="font-bold text-sm leading-tight px-2">
                        {reading.title}
                      </h3>
                    </div>
                  </div>
                  <div className="mt-3 text-center">
                    <p className="text-sm font-semibold text-gray-900">{reading.title}</p>
                    <p className="text-xs text-gray-600">{reading.author}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>
      </div>

      {/* Footer - Multicultural (elements from all) */}
      <footer className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-3">Course Information</h3>
              <p className="text-sm opacity-90">{courseData.code}</p>
              <p className="text-sm opacity-90">{courseData.semester}</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">Location</h3>
              <p className="text-sm opacity-90">{courseData.location}</p>
              <p className="text-sm opacity-90">{courseData.meetingTime}</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">University</h3>
              <p className="text-sm opacity-90">{courseData.university}</p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-6 text-center">
            <p className="text-sm opacity-75">
              An exploration of fantasy, race, and representation in Asian American culture
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HybridStyle;
