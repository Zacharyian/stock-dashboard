import { useState } from 'react'
import { ExternalLink } from 'lucide-react'

export default function ApiKeyModal({ onSave }) {
  const [key, setKey] = useState('')
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#0a0c10cc', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: '#111318', border: '1px solid #1e2330', borderRadius: 12, padding: 32, width: 400, maxWidth: '90vw' }}>
        <h2 style={{ fontFamily: 'DM Mono, monospace', fontSize: 15, fontWeight: 500, marginBottom: 8, color: '#00d4aa' }}>ENTER API KEY</h2>
        <p style={{ fontSize: 13, color: '#64748b', marginBottom: 20, lineHeight: 1.6 }}>This app uses Alpha Vantage for real stock data. Get a free key (25 req/day):</p>
        <a href="https://www.alphavantage.co/support/#api-key" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#7c6af7', marginBottom: 20, textDecoration: 'none', fontFamily: 'DM Mono, monospace' }}>
          alphavantage.co/support/#api-key <ExternalLink size={11} />
        </a>
        <input value={key} onChange={e => setKey(e.target.value)} placeholder="Your API key..." onKeyDown={e => e.key === 'Enter' && key.trim() && onSave(key.trim())}
          style={{ width: '100%', background: '#0d0f14', border: '1px solid #1e2330', borderRadius: 6, padding: '10px 14px', color: '#e2e8f0', fontFamily: 'DM Mono, monospace', fontSize: 13, outline: 'none', marginBottom: 16, boxSizing: 'border-box' }} />
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => key.trim() && onSave(key.trim())} style={{ flex: 1, background: '#00d4aa', border: 'none', borderRadius: 6, padding: '10px', color: '#0a0c10', fontFamily: 'DM Mono, monospace', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>CONNECT</button>
          <button onClick={() => onSave('demo')} style={{ flex: 1, background: '#111318', border: '1px solid #1e2330', borderRadius: 6, padding: '10px', color: '#64748b', fontFamily: 'DM Mono, monospace', fontSize: 13, cursor: 'pointer' }}>USE DEMO KEY</button>
        </div>
        <p style={{ fontSize: 11, color: '#64748b', marginTop: 12, textAlign: 'center' }}>Your key is stored locally in your browser only.</p>
      </div>
    </div>
  )
}
