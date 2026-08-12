import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { education } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Education
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto p-8 md:p-10 rounded-3xl bg-white/5 border border-white/10"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold">{education.degree}</h3>
                <p className="text-blue-400 font-semibold">{education.field}</p>
                <p className="text-gray-400">{education.institution}</p>
              </div>
            </div>
            <div className="flex flex-col sm:items-end gap-2 text-sm text-gray-400 shrink-0">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" /> {education.duration}
              </span>
              <span className="flex items-center gap-2 font-semibold text-white">
                <Award className="w-4 h-4 text-blue-400" /> CGPA: {education.cgpa}
              </span>
            </div>
          </div>

          <h4 className="text-sm uppercase tracking-wider text-gray-500 mb-4">Relevant Coursework</h4>
          <div className="flex flex-wrap gap-3">
            {education.coursework.map((course) => (
              <span
                key={course}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
              >
                {course}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
