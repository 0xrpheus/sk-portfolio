<svelte:head>
	<title>contact | your-name</title>
	<meta name="description" content="ways to get in touch with me." />
</svelte:head>

<section>
	<h1 class="font-semibold text-2xl mb-8 tracking-tighter">contact</h1>

	<p class="mb-4">
		i really do appreciate you stopping by; if you have any questions or suggestions, here are
		ways you can get in touch with me:
	</p>

	<ul class="list-disc pl-6">
		<li>
			email:{' '}
			<a
				class="text-neutral-600 dark:text-neutral-400 transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
				href="mailto:you@yourdomain.com"
			>
				you@yourdomain.com
			</a>
		</li>
		<li>
			alt. email:{' '}
			<a
				class="text-neutral-600 dark:text-neutral-400 transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
				href="mailto:you@gmail.com"
			>
				you@gmail.com
			</a>
		</li>
		<li>
			discord:{' '}
			<a
				class="text-neutral-600 dark:text-neutral-400 transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
				href="https://discordapp.com/users/YOUR_DISCORD_USER_ID"
			>
				your-discord-username
			</a>
		</li>
		<li>
			pgp:{' '}
			<a
				class="text-neutral-600 dark:text-neutral-400 transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
				href="YOUR_PGP_KEY_URL"
			>
				XXXX XXXX XXXX XXXX XXXX XXXX XXXX XXXX XXXX XXXX
			</a>
		</li>
	</ul>

	<hr class="my-8" />

	<p class="mb-4">other—somewhat—relevant links:</p>

	<ul class="list-disc pl-6">
		<li>
			github:{' '}
			<a
				class="text-neutral-600 dark:text-neutral-400 transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
				href="https://github.com/your-username"
			>
				github.com/your-username
			</a>
		</li>
		<li>
			linkedin:{' '}
			<a
				class="text-neutral-600 dark:text-neutral-400 transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
				href="https://linkedin.com/in/your-username"
			>
				linkedin.com/in/your-username
			</a>
		</li>
		<li>
			twitter:{' '}
			<a
				class="text-neutral-600 dark:text-neutral-400 transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
				href="https://twitter.com/your-username"
			>
				twitter.com/your-username
			</a>
		</li>
		<li>
			rss feed:{' '}
			<a
				class="text-neutral-600 dark:text-neutral-400 transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
				href="/rss.xml"
			>
				/rss.xml
			</a>
		</li>
	</ul>

	<p class="my-4">
		i currently live in [your city/timezone], so my timezone is [your timezone].
	</p>
	<p class="mb-4">
		if i don't respond on time, it's not you; it's me. (it might be you. i didn't want to say it,
		but now i'm in parentheses so i can be honest.)
	</p>
</section>

<!-- src/routes/rss.xml/+server.ts -->
