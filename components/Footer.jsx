import React from 'react'
export default function Footer() {
  return (
    <footer style={{ marginTop: '2rem', padding: '1rem', textAlign: 'center', color: '#7f8b8a' }}>
      <small>© {new Date().getFullYear()} DEX — Job Board • Not financial or legal advice</small>
    </footer>
  )
}