import { motion } from 'framer-motion';
import { BookOpen, Code2, FolderGit2, Lock, Recycle, TestTube2, CheckCircle2, ExternalLink } from 'lucide-react';
import { personal, projects } from '../data/portfolio';

// Visual identity per project card (icon + gradient), in the same order as `projects` in data/portfolio.ts
const cardStyles = [
  { icon: Code2, gradient: 'from-blue-600 to-cyan-400' },
  { icon: Recycle, gradient: 'from-emerald-600 to-teal-400' },
  { icon: TestTube2, gradient: 'from-orange-500 to-amber-400' },
  { icon: BookOpen, gradient: 'from-purple-600 to-fuchsia-400' },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-6"
            >
              Featured Projects
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 text-lg"
            >
              Software applications, AI/ML projects, research, and quality engineering — showing how I approach problems from build to validation.
            </motion.p>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-blue-400 font-semibold hover:text-blue-300 transition-colors"
          >
            View GitHub Profile <FolderGit2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, i) => {
            const style = cardStyles[i % cardStyles.length];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${style.gradient} flex items-center justify-center shadow-lg`}
                  >
                    <style.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Repository / paper status badge */}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 hover:bg-blue-500/20 transition-colors"
                    >
                      View Repository <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {!project.link && project.isPrivate && (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-500">
                      <Lock className="w-3 h-3" /> Private Repository
                    </span>
                  )}
                  {project.paperStatus && (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-300">
                      {project.paperStatus}
                    </span>
                  )}
                </div>

                <span className="text-blue-400 text-sm font-bold uppercase tracking-widest mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold mb-1 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{project.role}</p>
                <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>

                <ul className="space-y-2 mb-6">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
