import type { PageLoad } from './$types';

export const load: PageLoad = async ({ data }) => {
	// Dynamically import the markdown file as a Svelte component
	const component = await import(`../../../lib/posts/${data.post.slug}.md`);

	return {
		...data, // Pass through the metadata from +page.server.ts
		component: component.default,
		ontent: data.content
	};
};
