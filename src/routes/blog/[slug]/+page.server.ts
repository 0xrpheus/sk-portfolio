import { error } from '@sveltejs/kit';
import { getBlogPosts } from '$lib/utils/blog.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const posts = getBlogPosts();
	const post = posts.find((post) => post.slug === params.slug);

	if (!post) {
		throw error(404, 'Post not found');
	}

	return {
		title: post.metadata.title,
		description: post.metadata.summary,
		post,
		content: post.content // Add this line
	};
};
