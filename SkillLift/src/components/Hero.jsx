import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="bg-gradient-to-br from-white to-slate-50">
      <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Build your career with a toolkit recruiters notice</h2>
          <p className="mt-4 text-slate-600">SkillLift bundles a resume quick-check, skill visualization, and curated interview resources — all client-side demo features you can show on your resume.</p>

          <div className="mt-6 flex gap-4">
            <a href="#analyzer" className="btn-glow bg-primary text-white">Try Resume Analyzer</a>
            <a href="#resources" className="btn-glow border border-slate-200">Resources</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
