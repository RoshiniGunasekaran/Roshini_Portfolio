import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Briefcase, Sparkles } from 'lucide-react';
import { personal } from '../data/portfolio';

const quickFacts = [
  { icon: Briefcase, label: 'Focus', value: 'Software Engineering' },
  { icon: GraduationCap, label: 'Background', value: 'AI & Machine Learning' },
  { icon: MapPin, label: 'Location', value: personal.location },
  { icon: Sparkles, label: 'Status', value: personal.availability },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left: heading + quick facts */}
          <div className="lg:col-span-2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-6"
            >
              About Me
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 text-lg mb-10 leading-relaxed"
            >
              A quick snapshot of my engineering background, interests, and current career focus.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {quickFacts.map((fact, i) => (
                <motion.div
                  key={fact.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                    <fact.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">{fact.label}</p>
                    <p className="text-sm font-semibold text-white">{fact.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: summary + personal statement */}
          <div className="lg:col-span-3 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-10 rounded-3xl bg-white/5 border border-white/10"
            >
              <h3 className="text-xl font-bold mb-4 text-blue-400">Professional Summary</h3>
              <p className="text-gray-300 leading-relaxed text-lg">{personal.summary}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 md:p-10 rounded-3xl bg-gradient-to-br from-blue-600/10 to-cyan-400/5 border border-white/10"
            >
              <h3 className="text-xl font-bold mb-4 text-blue-400">What Drives Me</h3>
              <p className="text-gray-300 leading-relaxed text-lg">{personal.personalStatement}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
