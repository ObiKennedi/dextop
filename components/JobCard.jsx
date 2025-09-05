"use client"

import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function JobCard({ job, showExcerpt = false }) {
  const ref = useRef(null)
  useEffect(() => { if (ref.current) gsap.from(ref.current, { y: 12, opacity: 0, duration: 0.5 }) }, [])

  return (
    <article ref={ref} className="glass" style={{ display: 'flex', justifyContent: 'space-between', padding: 12, marginBottom: 8 }}>
      <div>
        <div style={{ fontWeight: 800 }}>{job.title}</div>
        <div style={{ color: '#9aa0a6', fontSize: 13 }}>{job.company} • {job.location}</div>
        {showExcerpt && <div style={{ marginTop: 8, color: '#cfe6de' }}>{job.excerpt}</div>}
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontWeight: 700 }}>{job.type}</div>
        <div style={{ color: '$muted' }}>{job.posted}</div>
      </div>
    </article>
  )
}