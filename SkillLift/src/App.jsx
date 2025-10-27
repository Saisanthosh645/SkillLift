import React from 'react'
import Hero from './components/Hero'
import ResumeAnalyzer from './components/ResumeAnalyzer'
import Resources from './components/Resources'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <header className="container mx-auto px-6 py-6 flex justify-between items-center">
        <h1 className="text-xl font-bold flex items-center gap-2"> <span className="text-primary">Skill</span>Lift</h1>
        <nav className="text-sm text-slate-600 hidden md:flex gap-6">
          <a href="#features">Features</a>
          <a href="#analyzer">Resume Analyzer</a>
          <a href="#resources">Resources</a>
        </nav>
      </header>

      <main className="flex-1">
        <Hero />
        <section id="features" className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard title="Resume Analyzer" desc="Upload or paste a resume and get instant heuristic feedback." />
            <FeatureCard title="Interactive Skills" desc="Add skills and watch a live skill-meter animate — great demo for employers." />
            <FeatureCard title="Resources & Cheatsheets" desc="Downloadable study packs and interview templates." />
          </div>
        </section>

        <section id="analyzer" className="container mx-auto px-6 py-12">
          <ResumeAnalyzer />
        </section>

        <section id="resources" className="container mx-auto px-6 py-12">
          <Resources />
        </section>
      </main>

      <Footer />
    </div>
  )
}

function FeatureCard({title, desc}){
  return (
    <div className="p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-slate-600">{desc}</p>
    </div>
  )
}
