---
title: 'The Album Exchange Story'
publishedAt: '2025-06-06'
summary: 'In the ever-evolving landscape of software development, the debate between dynamic and static typing continues to be a hot topic.'
---

During the height of Covid, a [bunch](https://tailwindcss.com/docs/padding) of brave people gathered around a table and said, "Enough is enough!" and decided to take matters into their own hands. So they made a Discord channel to pair up random people and recommend music, and this was called Album Exchange.
That no longer exists, and Spotify's recommendation algorithm—pardon my language—sucks ass, which is why I have decided to be brave and build a website to get album recommendations.

## The Core Idea

The concept is intentionally simple:

- I feature a weekly album pick on the homepage
- You can submit one album recommendation per week
- Your submission automatically becomes a playlist on my Spotify account
- Everyone can browse the gallery of all submitted albums
- The site shows what I'm currently listening to (when I am)

## Technical Challenges

### The Spotify API

I have never used Spotify's API before, so I had to learn to do a few things like:

1. Fetch album details for display
2. Create playlists automatically from submissions
3. Show my current listening status
4. Handle rate limits gracefully

The rate limit challenge was enjoyable. Spotify is generous with its limits, but you can hit walls quickly when fetching album art and details for every submission. I ended up implementing a caching strategy with multiple fallbacks:

```javascript
// cache album details for 24h
const albumDetailsCache = new Map();
const ALBUM_CACHE_DURATION = 24 * 60 * 60 * 1000;

// retry logic with exponential backoff
async function fetchWithRetry(fetchFn, maxRetries = MAX_RETRIES) {
	let retryDelay = INITIAL_RETRY_DELAY;

	for (let attempt = 0; attempt <= maxRetries; attempt++) {
		try {
			return await fetchFn();
		} catch (error) {
			if (error.status === 429) {
				const waitTime = error.retryAfter ? error.retryAfter * 1000 : retryDelay;
				await new Promise((resolve) => setTimeout(resolve, waitTime));
				retryDelay *= 2;
			}
		}
	}
}
```
