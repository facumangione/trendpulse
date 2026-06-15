export interface Keyword {
  word: string
  count: number
}

export interface Domain {
  domain: string
  count: number
}

export interface DailyStats {
  date: string
  total_stories: number
  avg_score: number
  top_domain: string | null
  top_keyword: string | null
}

export interface Story {
  id: number
  title: string
  url: string
  domain: string | null
  score: number
  comments: number
  author: string | null
  story_type: string
  fetched_at: string | null
}
