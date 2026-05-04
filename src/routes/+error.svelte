<script lang="ts">
	import { page } from '$app/stores';
</script>

<svelte:head>
	<title>404 - Page Not Found | whybhav</title>
</svelte:head>

<section>
	<h1 class="mb-8 text-2xl font-semibold tracking-tighter">
		{$page.status} - {$page.error?.message || 'Page Not Found'}
	</h1>
	<p class="mb-4">
		{#if $page.status === 404}
			An actual cat ate the page you were looking for, so sorry.
		{:else}
			Something went wrong. Please try again later.
		{/if}
	</p>
	<a
		href="/"
		class="text-neutral-600 underline transition-all hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-100"
	>
		← Back to home
	</a>
</section>
