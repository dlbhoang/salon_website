import React from 'react'

export function Marquee({ text }) {
  return (
    <div style={{
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      backgroundColor: '#f0f0f0',
      padding: '10px',
      margin: '20px 0',
      borderRadius: '4px'
    }}>
      <div style={{
        display: 'inline-block',
        animation: 'marquee 10s linear infinite'
      }}>
        {text}
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  )
}