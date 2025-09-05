import React from 'react'

export default function TopNav() {
  return (
    <header 
      className="glass header-hero" 
      style={{ margin: '1rem auto', padding: '0.75rem 1rem' }}
    >
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <img src="/icons/logo.png" alt="Dex Jobs" style={{ height: 36, width: 36 }} />
        <div style={{ fontWeight: 800, fontSize: 18 }}>DEX</div>
        <div style={{ color: '#9aa0a6', marginLeft: 8 }}>Jobs</div>
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <input className="glass" placeholder="Search roles or companies" style={{ padding: '0.5rem 0.75rem', width: 260 }} />
        <nav style={{ display: 'flex', gap: 12 }}>
          <a href="/jobs">Browse</a>
          <a href="#">Post a job</a>
        </nav>
      </div>
    </header>
  )
}