<script lang="ts">
	import { formatDate } from '$lib/utils/blog.js';
	import { page } from '$app/stores';

	// This gets the frontmatter from the .md file
	export let title: string;
	export let publishedAt: string;
	export let summary: string;
	export let image: string | undefined = undefined;

	const baseUrl = 'https://whybhav.in';

	// Generate structured data
	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: title,
		datePublished: publishedAt,
		dateModified: publishedAt,
		description: summary,
		image: image ? `${baseUrl}${image}` : `${baseUrl}/og?title=${encodeURIComponent(title)}`,
		url: `${baseUrl}/blog/${$page.params.slug}`,
		author: {
			'@type': 'Person',
			name: 'Vaibhav'
		}
	};
</script>

<svelte:head>
	<title>{title} | whybhav</title>
	<meta name="description" content={summary} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={summary} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="{baseUrl}/blog/{$page.params.slug}" />
	<meta property="article:published_time" content={publishedAt} />
	<meta name="twitter:card" content="summary_large_image" />
	<script type="application/ld+json">
{JSON.stringify(structuredData)}
	</script>
</svelte:head>

<section>
	<h1 class="title text-2xl font-semibold tracking-tighter">
		{title}
	</h1>
	<div class="mt-2 mb-8 flex items-center justify-between text-sm">
		<p class="text-sm text-neutral-600 dark:text-neutral-400">
			{formatDate(publishedAt)}
		</p>
	</div>
	<article class="prose">
		<slot />
	</article>
</section>
