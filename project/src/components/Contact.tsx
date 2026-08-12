import { motion } from 'framer-motion';
import { Mail, Contact2, FolderGit2, Phone, Download, Code2 } from 'lucide-react';
import { personal } from '../data/portfolio';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-blue-500/20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8 text-white">
              Let's build <br />
              <span className="text-blue-100">reliable software</span> together.
            </h2>
            <p className="text-blue-50 max-w-2xl mx-auto text-lg md:text-xl mb-12">
              {personal.availability} — reach out to talk about software engineering, AI/ML, or quality engineering opportunities.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
              {personal.resumeUrl && (
                <a
                  href={personal.resumeUrl}
                  download
                  className="group w-full sm:w-auto px-10 py-5 bg-white text-blue-600 rounded-full font-bold text-xl flex items-center justify-center gap-3 hover:bg-blue-50 transition-all hover:scale-105 active:scale-95"
                >
                  <Download className="w-6 h-6" />
                  Download Resume
                </a>
              )}
              <a
                href={`mailto:${personal.email}`}
                className={
                  personal.resumeUrl
                    ? 'group w-full sm:w-auto px-10 py-5 bg-blue-700/30 text-white rounded-full font-bold text-xl flex items-center justify-center gap-3 hover:bg-blue-700/50 backdrop-blur-sm transition-all border border-white/10 hover:scale-105 active:scale-95'
                    : 'group w-full sm:w-auto px-10 py-5 bg-white text-blue-600 rounded-full font-bold text-xl flex items-center justify-center gap-3 hover:bg-blue-50 transition-all hover:scale-105 active:scale-95'
                }
              >
                <Mail className="w-6 h-6" />
                Email Me
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto px-10 py-5 bg-blue-700/30 text-white rounded-full font-bold text-xl flex items-center justify-center gap-3 hover:bg-blue-700/50 backdrop-blur-sm transition-all border border-white/10 hover:scale-105 active:scale-95"
              >
                <Contact2 className="w-6 h-6" />
                Connect on LinkedIn
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-blue-50 text-sm font-medium">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <FolderGit2 className="w-4 h-4" /> GitHub
              </a>
              <a
                href={personal.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Code2 className="w-4 h-4" /> LeetCode
              </a>
              <a href={`tel:${personal.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4" /> {personal.phone}
              </a>
              <span className="flex items-center gap-2">{personal.location}</span>
            </div>
          </motion.div>

          {/* Abstract Decorations */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
}
