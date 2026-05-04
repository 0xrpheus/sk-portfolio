<script lang="ts">
	import { page } from '$app/stores';

	const navItems = [
		{ path: '/', name: 'home' },
		{ path: '/now', name: 'now' },
		{ path: '/blog', name: 'blog' },
		{ path: '/contact', name: 'contact' }
	];
</script>

<aside class="mb-16 -ml-[8px] tracking-tight">
	<div class="lg:sticky lg:top-20">
		<nav
			class="fade relative flex scroll-pr-6 flex-row items-start px-0 pb-0 md:relative md:overflow-auto"
			id="nav"
		>
			<div class="flex flex-row space-x-0 pr-10">
				{#each navItems as { path, name }}
					<a
						href={path}
						class="relative m-1 flex px-2 py-1 align-middle transition-all hover:text-neutral-800 dark:hover:text-neutral-200"
						class:text-neutral-800={$page.url.pathname === path}
						class:dark:text-neutral-200={$page.url.pathname === path}
					>
						{name}
					</a>
				{/each}
			</div>
		</nav>
	</div>
</aside>
