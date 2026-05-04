<script lang="ts">
	import { formatDate } from '$lib/utils/blog.js';
	import type { BlogPost } from '$lib/utils/blog.js';

	// The component now requires the `posts` prop.
	export let posts: BlogPost[];
</script>

<div>
	{#each posts.sort((a, b) => new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime()) as post}
		<a class="mb-4 flex flex-col space-y-1" href="/blog/{post.slug}">
			<div class="flex w-full flex-col space-x-0 md:flex-row md:space-x-2">
				<p class="w-[120px] text-neutral-600 tabular-nums dark:text-neutral-400">
					{formatDate(post.metadata.publishedAt, false)}
				</p>
				<p class="tracking-tight text-neutral-900 dark:text-neutral-100">
					{post.metadata.title}
				</p>
			</div>
		</a>
	{/each}
</div>
