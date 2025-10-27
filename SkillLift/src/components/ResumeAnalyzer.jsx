import React, {useState} from 'react'

export default function ResumeAnalyzer(){
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)

  function analyze(){
    const words = text.trim().split(/\s+/).filter(Boolean).length
    const email = /\b[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}\b/.test(text)
    const phone = /\b\+?\d[\d\s-]{6,}\b/.test(text)
    const score = Math.min(100, Math.round(words/5 + (email?10:0) + (phone?8:0)))
    setResult({words, email, phone, score})
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h3 className="text-xl font-semibold mb-4">Resume Analyzer</h3>
      <textarea value={text} onChange={e=>setText(e.target.value)} rows={8} className="w-full border rounded p-3" placeholder="Paste your resume text here" />
      <div className="mt-4 flex gap-3">
        <button onClick={analyze} className="btn-glow bg-primary text-white">Analyze</button>
        <button onClick={()=>{setText(''); setResult(null)}} className="btn-glow border">Clear</button>
      </div>

      {result && (
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <div className="p-4 border rounded">
            <div className="text-sm text-slate-500">Word count</div>
            <div className="font-semibold text-2xl">{result.words}</div>
          </div>
          <div className="p-4 border rounded">
            <div className="text-sm text-slate-500">Score</div>
            <div className="font-semibold text-2xl">{result.score}/100</div>
          </div>
        </div>
      )}
    </div>
  )
}
