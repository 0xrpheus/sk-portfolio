<script lang="ts">
	import '../app.css';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { page } from '$app/stores';
	import { dev } from '$app/environment';

	// Base metadata
	const baseUrl = 'https://whybhav.in';
	const defaultTitle = 'whybhav';
	const defaultDescription =
		'Personal portfolio and blog of Vaibhav (bhav), a 24 y/o graduate student who loves making cool stuff, photography, and writing.';
</script>

<svelte:head>
	<title>{$page.data.title ? `${$page.data.title} | ${defaultTitle}` : defaultTitle}</title>
	<meta name="description" content={$page.data.description || defaultDescription} />
	<meta property="og:title" content={$page.data.title || defaultTitle} />
	<meta property="og:description" content={$page.data.description || defaultDescription} />
	<meta property="og:url" content={`${baseUrl}${$page.url.pathname}`} />
	<meta property="og:site_name" content="whybhav" />
	<meta property="og:locale" content="en_US" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href={`${baseUrl}${$page.url.pathname}`} />
</svelte:head>

<div class="mx-4 mt-8 max-w-xl antialiased lg:mx-auto">
	<main class="mt-6 flex min-w-0 flex-auto flex-col px-2 md:px-0">
		<Nav />
		<slot />
		<Footer />
	</main>
</div>
