import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { courseData } from '../data/courseData';
import StyleSwitcher from '../components/StyleSwitcher';

const AmericanStyle = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Minimalist Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-8 py-6 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm font-medium text-gray-500"
          >
            {courseData.code}
          </motion.div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Hamburger Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed top-0 right-0 bottom-0 w-80 bg-white shadow-2xl z-50 p-8"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6 p-2 hover:bg-gray-50 rounded-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <nav className="mt-16 space-y-6">
              <a href="#overview" className="block text-lg hover:text-gray-600 transition-colors">Overview</a>
              <a href="#instructors" className="block text-lg hover:text-gray-600 transition-colors">Instructors</a>
              <a href="#schedule" className="block text-lg hover:text-gray-600 transition-colors">Schedule</a>
              <a href="#assignments" className="block text-lg hover:text-gray-600 transition-colors">Assignments</a>
              <a href="#readings" className="block text-lg hover:text-gray-600 transition-colors">Readings</a>
            </nav>
            <div className="mt-12">
              <StyleSwitcher />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section - Generous Whitespace */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-40 pb-32 px-8"
      >
        <div className="max-w-3xl mx-auto">
          <h1 className="text-6xl font-light leading-tight mb-8 tracking-tight">
            {courseData.title}
          </h1>
          <div className="space-y-3 text-lg text-gray-500">
            <p>{courseData.semester}</p>
            <p>{courseData.meetingTime}</p>
            <p>{courseData.location}</p>
          </div>
        </div>
      </motion.section>

      {/* Course Description - Progressive Disclosure */}
      <section id="overview" className="py-32 px-8 bg-gray-50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-2xl leading-relaxed text-gray-700 font-light">
            {courseData.description}
          </p>
        </motion.div>
      </section>

      {/* Instructors - Clean Cards */}
      <section id="instructors" className="py-32 px-8">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-light mb-16"
          >
            Instructors
          </motion.h2>
          <div className="space-y-8">
            {courseData.instructors.map((instructor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-2xl font-medium mb-2">{instructor.name}</h3>
                <p className="text-gray-500 mb-2">{instructor.role}</p>
                <a href={`mailto:${instructor.email}`} className="text-blue-600 hover:text-blue-700">
                  {instructor.email}
                </a>
                {instructor.sections && (
                  <p className="text-gray-600 mt-3 text-sm">{instructor.sections}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule - Expandable */}
      <section id="schedule" className="py-32 px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-light mb-16"
          >
            Course Schedule
          </motion.h2>
          <div className="space-y-4">
            {courseData.schedule.map((week, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <button
                  onClick={() => toggleSection(`week-${week.number}`)}
                  className="w-full text-left bg-white rounded-xl p-8 hover:shadow-md transition-all"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-sm text-gray-500 font-medium">Week {week.number}</span>
                      <h3 className="text-xl mt-1">{week.title}</h3>
                    </div>
                    <svg
                      className={`w-5 h-5 text-gray-400 transition-transform ${
                        expandedSection === `week-${week.number}` ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Assignments */}
      <section id="assignments" className="py-32 px-8">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-light mb-16"
          >
            Assignments
          </motion.h2>
          <div className="space-y-6">
            {courseData.assignments.map((assignment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex justify-between items-start py-6 border-b border-gray-200 last:border-0"
              >
                <div>
                  <h3 className="text-xl mb-1">{assignment.name}</h3>
                  {assignment.description && (
                    <p className="text-gray-500 text-sm">{assignment.description}</p>
                  )}
                </div>
                <span className="text-2xl font-light text-gray-400">{assignment.percentage}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Readings */}
      <section id="readings" className="py-32 px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-light mb-16"
          >
            Required Readings
          </motion.h2>
          <div className="space-y-8">
            {courseData.readings.map((reading, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm"
              >
                <p className="text-2xl font-light mb-2">{reading.title}</p>
                <p className="text-gray-500">{reading.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer className="py-16 px-8 border-t border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            {courseData.university} • {courseData.semester}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AmericanStyle;
