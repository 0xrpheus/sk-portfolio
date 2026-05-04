<script lang="ts">
	export let src: string;
	export let alt: string;
	export let caption: string;
	export let width: number = 600;
	export let height: number = 400;
</script>

<figure class="my-6">
	<img {src} {alt} {width} {height} class="h-auto w-full rounded-lg" loading="lazy" />
	{#if caption}
		<figcaption class="mt-2 text-center text-sm text-neutral-600 italic dark:text-neutral-400">
			{caption}
		</figcaption>
	{/if}
</figure>
