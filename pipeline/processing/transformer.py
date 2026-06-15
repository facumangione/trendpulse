import pandas as pd
import re
from collections import Counter
from datetime import datetime

STOPWORDS = {
    "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for",
    "of", "with", "by", "from", "is", "it", "this", "that", "are", "was",
    "as", "be", "been", "has", "have", "had", "do", "does", "did", "will",
    "would", "could", "should", "may", "might", "can", "not", "no", "how",
    "why", "what", "when", "where", "who", "which", "i", "you", "he", "she",
    "we", "they", "my", "your", "his", "her", "our", "their", "its",
    "show", "hn", "ask", "tell", "new", "get", "use", "using", "used",
    "via", "vs", "year", "years", "make", "made", "up", "out", "about",
}


def extract_keywords(titles: list[str]) -> Counter:
    words = []
    for title in titles:
        cleaned = re.sub(r"[^\w\s]", " ", title.lower())
        tokens = cleaned.split()
        words.extend([w for w in tokens if len(w) > 3 and w not in STOPWORDS])
    return Counter(words)


def process_stories(stories: list[dict]) -> dict:
    if not stories:
        return {}

    df = pd.DataFrame(stories)
    today = datetime.utcnow().strftime("%Y-%m-%d")

    # Extract keywords from titles
    keyword_counts = extract_keywords(df["title"].tolist())
    top_keywords = [{"word": word, "count": count, "date": today}
                    for word, count in keyword_counts.most_common(50)]

    # Domain stats
    domain_counts = df["domain"].dropna().value_counts().head(10)
    top_domains = [{"domain": d, "count": int(c)} for d, c in domain_counts.items()]

    # Daily stats
    daily_stats = {
        "date": today,
        "total_stories": len(df),
        "avg_score": round(float(df["score"].mean()), 2),
        "top_domain": top_domains[0]["domain"] if top_domains else None,
        "top_keyword": top_keywords[0]["word"] if top_keywords else None,
    }

    print(f"✅ Processed {len(stories)} stories — top keyword: {daily_stats['top_keyword']}")
    return {
        "keywords": top_keywords,
        "domains": top_domains,
        "daily_stats": daily_stats,
        "stories": stories,
    }
