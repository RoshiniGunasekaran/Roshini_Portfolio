import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, CheckCircle2, Download } from 'lucide-react';
import { personal } from '../data/portfolio';

const engineeringLines = [
  { name: 'Java · OOP · Data Structures & Algorithms', status: 'core' },
  { name: 'SQL · REST APIs · Web Development', status: 'build' },
  { name: 'AI/ML · Computer Vision · Research', status: 'ai' },
  { name: 'Automation · API Testing · Debugging', status: 'quality' },
];

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-400/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-blue-400 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            {personal.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400"
          >
            Hi, I'm {personal.name.split(' ')[0]} <br />
            <span className="text-blue-500">{personal.title}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed"
          >
            {personal.tagline} My work combines Java, SQL, web development, AI/ML, and automation, with hands-on experience building and validating software in a healthcare technology environment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {personal.resumeUrl && (
              <a
                href={personal.resumeUrl}
                download
                className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center gap-2">
                  <Download className="w-5 h-5" /> Download Resume
                </span>
              </a>
            )}
            <a
              href="#projects"
              className="group px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-bold text-lg transition-all flex items-center gap-2"
            >
              View Projects <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-bold text-lg transition-all flex items-center gap-2"
            >
              Let's Connect <ChevronRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 relative max-w-5xl mx-auto grid md:grid-cols-5 gap-8 items-center"
        >
          <div className="md:col-span-2 flex justify-center">
            <div className="relative">
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/10">
                <img
                  src="/profile.jpg"
                  alt={`${personal.name}, ${personal.title}`}
                  className="w-full h-full object-cover"
                  loading="eager"
                  width={256}
                  height={256}
                />
              </div>
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-6 hidden sm:block p-4 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center shrink-0">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold">Research Result</p>
                    <p className="text-[11px] text-gray-400">98.67% validation accuracy</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl shadow-blue-500/10">
              <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10 bg-black/40">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-3 text-xs text-gray-500 font-mono">engineering-stack</span>
              </div>
              <div className="p-6 md:p-8 font-mono text-sm md:text-base text-left space-y-3">
                {engineeringLines.map((line, i) => (
                  <motion.div
                    key={line.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.15 }}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                    <span className="truncate">{line.name}</span>
                    <span className="ml-auto text-xs text-gray-600 hidden sm:block">{line.status}</span>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="pt-3 mt-3 border-t border-white/10 text-blue-300 font-semibold"
                >
                  Build · Validate · Improve
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
