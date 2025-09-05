import React from 'react'

export default function Hero() {
  return (
    <section className="glass header-hero" style={{ padding: 24 }}>
      <div>
        <h1 style={{ margin: 0 }}>Find your next role</h1>
        <p style={{ color: '#9aa0a6' }}>Curated listings for creatives, builders, and operators.</p>
      </div>
      <div>
        <button className="glass" style={{ padding: '0.6rem 1rem', fontWeight: 700 }}>Post a Job</button>
      </div>
    </section>
  )
}