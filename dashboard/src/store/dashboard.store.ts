import { create } from 'zustand'
import { api } from '../lib/api'
import { Keyword, Domain, DailyStats, Story } from '../types'

interface DashboardState {
  keywords: Keyword[]
  domains: Domain[]
  stats: DailyStats[]
  stories: Story[]
  isLoading: boolean
  lastUpdated: string | null
  fetchAll: () => Promise<void>
}

export const useDashboardStore = create<DashboardState>((set) => ({
  keywords: [],
  domains: [],
  stats: [],
  stories: [],
  isLoading: false,
  lastUpdated: null,

  fetchAll: async () => {
    set({ isLoading: true })
    try {
      const [kwRes, domRes, statsRes, storiesRes] = await Promise.all([
        api.get('/keywords?limit=20'),
        api.get('/domains?limit=10'),
        api.get('/stats'),
        api.get('/stories?limit=20'),
      ])
      set({
        keywords: kwRes.data.data,
        domains: domRes.data.data,
        stats: statsRes.data.data,
        stories: storiesRes.data.data,
        lastUpdated: new Date().toLocaleTimeString(),
      })
    } catch (err) {
      console.error('Failed to fetch dashboard data', err)
    } finally {
      set({ isLoading: false })
    }
  },
}))
