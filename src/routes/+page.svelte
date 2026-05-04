<script lang="ts">
	import BlogPosts from '$lib/components/BlogPosts.svelte';
	import type { PageData } from './$types';

	export let data: PageData;
</script>

<section>
	<h1 class="mb-8 text-2xl font-semibold tracking-tighter">
		hi! i'm [your name] :)
	</h1>
	<p class="mb-4">[narrator's voice]:</p>
	<p class="mb-4">
		[your name] is a [describe yourself — e.g. "twenty-something year old developer who likes making cool shit for the web"].
	</p>
	<p class="mb-4">
		[he/she/they] often tries to interest you in everything all of the time through [his/her/their] questionable{' '}
		<a
			class="text-neutral-600 transition-all hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-neutral-100"
			href="https://your-blog-or-newsletter-url.com/"
			target="_blank"
		>
			writing
		</a>
		{' '}and what critics refer to as just-good-enough photography. [he/she/they] loves all things [your interests].
	</p>
	<p class="mb-4">
		[add a closing thought about yourself or what you care about.]
	</p>
	<div class="my-8">
		<BlogPosts posts={data.posts} />
	</div>
</section>
