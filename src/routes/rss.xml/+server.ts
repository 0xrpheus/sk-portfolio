import { getBlogPosts } from '$lib/utils/blog.js';
import type { BlogPost } from '$lib/utils/blog.js';

const baseUrl = 'https://yourdomain.com';

export async function GET() {
	const allBlogs = getBlogPosts();

	const itemsXml = allBlogs
		.sort((a: BlogPost, b: BlogPost) => {
			if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
				return -1;
			}
			return 1;
		})
		.map(
			(post) =>
				`<item>
          <title>${post.metadata.title}</title>
          <link>${baseUrl}/blog/${post.slug}</link>
          <description>${post.metadata.summary || ''}</description>
          <pubDate>${new Date(post.metadata.publishedAt).toUTCString()}</pubDate>
        </item>`
		)
		.join('\n');

	const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
        <title>your-name</title>
        <link>${baseUrl}</link>
        <description>Personal blog of Your Name</description>
        ${itemsXml}
    </channel>
  </rss>`;

	return new Response(rssFeed, {
		headers: {
			'Content-Type': 'text/xml'
		}
	});
}
