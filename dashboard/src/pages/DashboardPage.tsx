import { useEffect } from 'react'
import { useDashboardStore } from '../store/dashboard.store'
import KeywordsChart from '../components/charts/KeywordsChart'
import DomainsChart from '../components/charts/DomainsChart'
import ActivityChart from '../components/charts/ActivityChart'

export default function DashboardPage() {
  const { keywords, domains, stats, stories, isLoading, lastUpdated, fetchAll } = useDashboardStore()

  useEffect(() => {
    fetchAll()
    const interval = setInterval(fetchAll, 5 * 60 * 1000) // refresh every 5 min
    return () => clearInterval(interval)
  }, [])

  const latestStats = stats[stats.length - 1]

  const summaryCards = [
    { label: 'Stories today', value: latestStats?.total_stories ?? '—', icon: '📰' },
    { label: 'Avg score', value: latestStats?.avg_score?.toFixed(1) ?? '—', icon: '⭐' },
    { label: 'Top keyword', value: latestStats?.top_keyword ?? '—', icon: '🔥' },
    { label: 'Top source', value: latestStats?.top_domain ?? '—', icon: '🌐' },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-purple-600 flex items-center justify-center text-xs font-bold">T</div>
            <span className="font-semibold text-slate-100">TrendPulse</span>
          </div>
          <div className="flex items-center gap-3">
            {lastUpdated && <span className="text-xs text-slate-500">Updated {lastUpdated}</span>}
            <button
              onClick={fetchAll}
              disabled={isLoading}
              className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-semibold rounded-lg px-3 py-1.5 transition-colors"
            >
              {isLoading ? 'Refreshing...' : '↻ Refresh'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-slate-100">HackerNews Trends</h1>
          <p className="text-sm text-slate-400 mt-0.5">Real-time analysis of top stories and keywords</p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {summaryCards.map((card) => (
            <div key={card.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-slate-400">{card.label}</p>
                <span className="text-lg">{card.icon}</span>
              </div>
              <p className="text-xl font-bold text-slate-100 truncate">{card.value}</p>
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <KeywordsChart data={keywords} />
          <DomainsChart data={domains} />
        </div>

        {/* Activity chart */}
        <div className="mb-4">
          <ActivityChart data={stats} />
        </div>

        {/* Stories list */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800">
            <h3 className="font-semibold text-slate-100">Top Stories</h3>
          </div>
          {isLoading && stories.length === 0 ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : stories.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No stories yet — run the pipeline first
            </div>
          ) : (
            <div className="divide-y divide-slate-800/50">
              {stories.map((story) => (
                <a
                  key={story.id}
                  href={story.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 px-5 py-3 hover:bg-slate-800/50 transition-colors group"
                >
                  <div className="flex-shrink-0 w-10 text-center">
                    <span className="text-sm font-semibold text-purple-400">{story.score}</span>
                    <p className="text-xs text-slate-500">pts</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-100 group-hover:text-purple-300 transition-colors truncate">
                      {story.title}
                    </p>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-slate-500">
                      {story.domain && <span>{story.domain}</span>}
                      {story.author && <span>by {story.author}</span>}
                      <span>💬 {story.comments}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
