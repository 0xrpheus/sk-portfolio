<script lang="ts">
	import BlogPosts from '$lib/components/BlogPosts.svelte';
	import type { PageData } from './$types';

	export let data: PageData;
</script>

<svelte:head>
	<title>Blog | whybhav</title>
	<meta name="description" content="Read my blog." />
</svelte:head>

<section>
	<h1 class="mb-8 text-2xl font-semibold tracking-tighter">my blog</h1>
	<BlogPosts posts={data.posts} />
</section>
