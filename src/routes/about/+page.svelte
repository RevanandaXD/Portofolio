<script lang="ts">
	import Footer from '#lib/components/Footer.svelte';
	import About from '#lib/components/landing/About.svelte';
	import { aboutMe } from '#lib/data/config.ts';
</script>

<svelte:head>
	<title>About Me — {aboutMe.name}</title>
	<meta
		name="description"
		content="About {aboutMe.name} — {aboutMe.passion} based in {aboutMe.city}, {aboutMe.country}."
	/>
</svelte:head>

<main class="mx-auto max-w-5xl px-6 py-16 lg:py-28">
	<About />
	<Footer />
</main>

