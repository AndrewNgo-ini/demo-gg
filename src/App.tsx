import React, { useState } from 'react';
import { Terminal, Code2, Mail, Copy, Check, Sparkles, Github, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [copied, setCopied] = useState(false);
  const email = "hieungo.ai.forwork@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const techStack = [
    'TypeScript', 'React', 'Node.js', 'AI Integration', 'Full-Stack Web'
  ];

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 flex items-center justify-center p-4 sm:p-6 font-sans">
      <motion.main 
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-stone-950/80 border border-stone-800 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-sm"
      >
        {/* Header Badge */}
        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Available for projects
          </span>
          <Terminal className="w-4 h-4 text-stone-500" />
        </div>

        {/* Name & Title */}
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Hieu Ngo
          </h1>
          <p className="text-stone-400 text-base sm:text-lg flex items-center gap-2">
            <Code2 className="w-5 h-5 text-indigo-400 shrink-0" />
            <span>Software Developer</span>
          </p>
        </div>

        {/* Short Bio */}
        <p className="text-stone-300 text-sm leading-relaxed mb-6">
          Passionate about crafting clean, efficient code and building scalable modern web applications with intuitive user experiences.
        </p>

        {/* Tech Tags */}
        <div className="mb-8">
          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-3">
            Core Focus
          </p>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span 
                key={tech} 
                className="px-2.5 py-1 text-xs rounded-md bg-stone-900 text-stone-300 border border-stone-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Contact Action */}
        <div className="pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row gap-3">
          <a
            href={`mailto:${email}`}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-100 text-stone-900 font-medium text-sm hover:bg-white transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Get in touch</span>
          </a>
          <button
            onClick={handleCopy}
            title="Copy Email"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 text-stone-300 border border-stone-800 font-medium text-sm hover:bg-stone-800 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>
      </motion.main>
    </div>
  );
}

