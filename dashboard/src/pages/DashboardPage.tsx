import { useEffect, useState } from 'react'
import { useDashboardStore } from '../store/dashboard.store'

export default function DashboardPage() {
  const { keywords, domains, stories, isLoading, lastUpdated, fetchAll } = useDashboardStore()
  const [dark, setDark] = useState(true)

  useEffect(() => {
    fetchAll()
    const interval = setInterval(fetchAll, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const totalStories = stories.length
  const avgScore = stories.length
    ? Math.round(stories.reduce((s, t) => s + t.score, 0) / stories.length)
    : 0
  const topKeyword = keywords[0]?.word ?? '—'
  const topDomain = domains[0]?.domain ?? '—'
  const maxKw = keywords[0]?.count ?? 1

  const theme = dark
    ? {
        bg: '#0a0a0a',
        surface: '#141414',
        surface2: '#1c1c1c',
        border: 'rgba(255,255,255,0.07)',
        text: '#f5f5f5',
        muted: '#888',
        accent: '#e5191e',
        accentBg: 'rgba(229,25,30,0.12)',
        accentBorder: 'rgba(229,25,30,0.3)',
        accentDim: '#ff4d52',
        toggle: '#1c1c1c',
        toggleBorder: 'rgba(255,255,255,0.1)',
      }
    : {
        bg: '#f7f7f7',
        surface: '#ffffff',
        surface2: '#f0f0f0',
        border: 'rgba(0,0,0,0.08)',
        text: '#111111',
        muted: '#666',
        accent: '#cc1014',
        accentBg: 'rgba(204,16,20,0.08)',
        accentBorder: 'rgba(204,16,20,0.25)',
        accentDim: '#e5191e',
        toggle: '#ffffff',
        toggleBorder: 'rgba(0,0,0,0.1)',
      }

  const t = theme

  const COLORS = [
    t.accent,
    dark ? '#c0392b' : '#a93226',
    dark ? '#e74c3c' : '#cb4335',
    dark ? '#922b21' : '#7b241c',
    dark ? '#ff6b6b' : '#e55039',
    dark ? '#d63031' : '#b03a2e',
    dark ? '#e17055' : '#c0392b',
    dark ? '#fab1a0' : '#e55039',
  ]

  return (
    <div style={{ minHeight: '100vh', background: t.bg, fontFamily: 'Inter, system-ui, sans-serif', transition: 'background 0.3s, color 0.3s' }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .phase-label { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
        .phase-num { width: 22px; height: 22px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0; }
        .card { border-radius: 14px; transition: background 0.3s, border-color 0.3s; }
        .story-row:hover { background: ${t.accentBg}; }
        .story-row { transition: background 0.15s; }
        a { color: inherit; text-decoration: none; }
        .live-dot { width: 7px; height: 7px; border-radius: 50%; background: ${t.accent}; animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        .toggle-btn { cursor: pointer; border: none; display: flex; align-items: center; gap: 6px; transition: all 0.2s; }
        .toggle-btn:hover { opacity: 0.8; }
        .refresh-btn:hover { border-color: ${t.accent} !important; color: ${t.accent} !important; }
        .refresh-btn { transition: all 0.2s; cursor: pointer; }
      `}</style>

      <div style={{ maxWidth: 840, margin: '0 auto', padding: '28px 20px 60px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 36, paddingBottom: 20, borderBottom: `1px solid ${t.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 20px ${t.accent}50` }}>
              <span style={{ fontSize: 20 }}>📡</span>
            </div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: t.text, letterSpacing: '-0.02em' }}>TrendPulse</div>
              <div style={{ fontSize: 11, color: t.muted }}>HackerNews · análisis en tiempo real</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {lastUpdated && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: t.accentBg, border: `1px solid ${t.accentBorder}`, borderRadius: 20, padding: '4px 12px' }}>
                <div className="live-dot" />
                <span style={{ fontSize: 11, color: t.accent, fontWeight: 500 }}>{lastUpdated}</span>
              </div>
            )}

            {/* Dark/Light toggle */}
            <button
              className="toggle-btn"
              onClick={() => setDark(!dark)}
              style={{ fontSize: 18, background: t.toggle, border: `1px solid ${t.toggleBorder}`, borderRadius: 8, padding: '6px 10px' }}
            >
              {dark ? '☀️' : '🌙'}
            </button>

            <button
              className="refresh-btn"
              onClick={fetchAll}
              disabled={isLoading}
              style={{ fontSize: 12, padding: '7px 14px', border: `1px solid ${t.border}`, borderRadius: 8, background: t.surface, color: t.muted }}
            >
              {isLoading ? '↻ Cargando...' : '↻ Refresh'}
            </button>
          </div>
        </div>

        {/* FASE 1 — Resumen */}
        <div className="phase-label">
          <div className="phase-num" style={{ background: t.accentBg, color: t.accent, border: `1px solid ${t.accentBorder}` }}>1</div>
          <span style={{ fontSize: 11, fontWeight: 600, color: t.muted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Resumen del día</span>
          <div style={{ flex: 1, height: 1, background: t.border }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 36 }}>
          {[
            { icon: '📰', label: 'Stories hoy', value: isLoading ? '—' : totalStories },
            { icon: '⭐', label: 'Score prom.', value: isLoading ? '—' : avgScore },
            { icon: '🔥', label: 'Top keyword', value: isLoading ? '—' : topKeyword },
            { icon: '🌐', label: 'Top fuente', value: isLoading ? '—' : topDomain },
          ].map(({ icon, label, value }) => (
            <div key={label} className="card" style={{ background: t.surface, border: `1px solid ${t.border}`, padding: '18px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: 11, color: t.muted, fontWeight: 500 }}>{label}</span>
                <span style={{ fontSize: 18 }}>{icon}</span>
              </div>
              <div style={{ fontSize: String(value).length > 8 ? 15 : 22, fontWeight: 700, color: t.text, wordBreak: 'break-word', lineHeight: 1.2 }}>{value}</div>
              <div style={{ marginTop: 10, height: 2, borderRadius: 2, background: t.accentBg }}>
                <div style={{ height: 2, borderRadius: 2, background: t.accent, width: '60%' }} />
              </div>
            </div>
          ))}
        </div>

        {/* FASE 2 — Keywords */}
        <div className="phase-label">
          <div className="phase-num" style={{ background: t.accentBg, color: t.accent, border: `1px solid ${t.accentBorder}` }}>2</div>
          <span style={{ fontSize: 11, fontWeight: 600, color: t.muted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Keywords en tendencia</span>
          <div style={{ flex: 1, height: 1, background: t.border }} />
        </div>

        <div className="card" style={{ background: t.surface, border: `1px solid ${t.border}`, padding: '20px', marginBottom: 36 }}>
          {keywords.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 32, color: t.muted, fontSize: 13 }}>Sin datos — corré el pipeline</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {keywords.slice(0, 12).map((kw, i) => (
                <div key={kw.word} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 11, color: t.muted, minWidth: 90, textAlign: 'right' }}>{kw.word}</span>
                  <div style={{ flex: 1, background: t.surface2, borderRadius: 4, height: 8, overflow: 'hidden' }}>
                    <div style={{ width: `${(kw.count / maxKw) * 100}%`, background: COLORS[i % COLORS.length], borderRadius: 4, height: 8, transition: 'width 0.5s ease' }} />
                  </div>
                  <div style={{ minWidth: 32, height: 20, borderRadius: 10, background: t.accentBg, border: `1px solid ${t.accentBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: t.accent }}>{kw.count}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* FASE 3 — Fuentes */}
        <div className="phase-label">
          <div className="phase-num" style={{ background: t.accentBg, color: t.accent, border: `1px solid ${t.accentBorder}` }}>3</div>
          <span style={{ fontSize: 11, fontWeight: 600, color: t.muted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Fuentes más activas</span>
          <div style={{ flex: 1, height: 1, background: t.border }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 36 }}>
          {domains.length === 0 ? (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 32, color: t.muted, fontSize: 13 }}>Sin datos aún</div>
          ) : domains.slice(0, 5).map((d, i) => (
            <div key={d.domain} className="card" style={{ background: t.surface, border: `1px solid ${t.border}`, padding: '16px 10px', textAlign: 'center' }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: t.accentBg, border: `1px solid ${t.accentBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                <span style={{ fontSize: 18 }}>🔗</span>
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: COLORS[i % COLORS.length] }}>{d.count}</div>
              <div style={{ fontSize: 10, color: t.muted, marginTop: 4, wordBreak: 'break-all', lineHeight: 1.4 }}>{d.domain}</div>
            </div>
          ))}
        </div>

        {/* FASE 4 — Stories */}
        <div className="phase-label">
          <div className="phase-num" style={{ background: t.accentBg, color: t.accent, border: `1px solid ${t.accentBorder}` }}>4</div>
          <span style={{ fontSize: 11, fontWeight: 600, color: t.muted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Top stories ahora</span>
          <div style={{ flex: 1, height: 1, background: t.border }} />
        </div>

        <div className="card" style={{ background: t.surface, border: `1px solid ${t.border}`, overflow: 'hidden' }}>
          {isLoading && stories.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: t.muted }}>Cargando...</div>
          ) : stories.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: t.muted, fontSize: 13 }}>Sin stories — corré el pipeline primero</div>
          ) : stories.map((story, i) => (
            <a
              key={story.id}
              href={story.url || `https://news.ycombinator.com/item?id=${story.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="story-row"
              style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '14px 18px', borderBottom: `1px solid ${t.border}` }}
            >
              <div style={{ minWidth: 44, height: 44, borderRadius: 10, background: t.accentBg, border: `1px solid ${t.accentBorder}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: COLORS[i % COLORS.length] }}>{story.score}</span>
                <span style={{ fontSize: 9, color: t.muted }}>pts</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: t.text, lineHeight: 1.45, marginBottom: 5 }}>{story.title}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 11, color: t.muted }}>
                  {story.domain && <span>🔗 {story.domain}</span>}
                  <span>💬 {story.comments}</span>
                  {story.author && <span>por {story.author}</span>}
                </div>
              </div>
              <span style={{ fontSize: 16, color: t.muted, flexShrink: 0, marginTop: 2 }}>↗</span>
            </a>
          ))}
        </div>

      </div>
    </div>
  )
}