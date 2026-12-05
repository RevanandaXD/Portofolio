<script lang="ts">
	import Footer from '#lib/components/layout/Footer.svelte';
	import About from '#lib/components/landing/About.svelte';
	import Activity from '#lib/components/landing/Activity.svelte';
	import Contact from '#lib/components/landing/Contact.svelte';
	import Hero from '#lib/components/landing/Hero.svelte';
	import Project from '#lib/components/landing/Project.svelte';
	import TechStack from '#lib/components/landing/TechStack.svelte';
	import type { PageProps } from './$types';
	import Certificate from '#lib/components/landing/Certificate.svelte';

	let { data }: PageProps = $props();
</script>

<main class="mx-auto max-w-5xl px-6 py-16 lg:py-28">
	<Hero />
	<About />
	<Project />
	<TechStack />
	<Activity contrib={data.contrib} />
	<Certificate />
	<Contact />
	<Footer />
</main>
