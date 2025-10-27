import React from 'react'

export default function Resources(){
  const packs = [
    {title:'Interview Cheatsheet', desc:'One-page questions for fresher interviews', href:'#'},
    {title:'Data Structures Guide', desc:'Quick DSA notes', href:'#'},
    {title:'UiPath Quickstart', desc:'RPA beginner steps', href:'#'}
  ]
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {packs.map(p=> (
        <div key={p.title} className="p-4 border rounded-2xl">
          <h4 className="font-semibold">{p.title}</h4>
          <p className="text-sm text-slate-600">{p.desc}</p>
          <a className="mt-4 inline-block btn-glow border" href={p.href}>Download</a>
        </div>
      ))}
    </div>
  )
}
