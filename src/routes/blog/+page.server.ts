import { getBlogPosts } from '$lib/utils/blog.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const posts = getBlogPosts();
	// Return posts without the content for the list page
	return {
		posts: posts.map((post) => ({
			slug: post.slug,
			metadata: post.metadata
		}))
	};
};
