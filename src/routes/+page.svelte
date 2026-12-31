<script lang="ts">
	import Footer from '#lib/components/layout/Footer.svelte';
	import About from '#lib/components/landing/About.svelte';
	import Activity from '#lib/components/landing/Activity.svelte';
	import Contact from '#lib/components/landing/Contact.svelte';
	import Experience from '#lib/components/landing/Experience.svelte';
	import Hero from '#lib/components/landing/Hero.svelte';
	import Project from '#lib/components/landing/Project.svelte';
	import TechStack from '#lib/components/landing/TechStack.svelte';
	import Certificate from '#lib/components/landing/Certificate.svelte';
</script>

<main class="mx-auto max-w-7xl px-6 pt-16 lg:pt-28">
	<Hero />
	<About />
	<Project />
	<Experience />
	<TechStack />
	<Activity />
	<Certificate />
	<Contact />
	<Footer />
</main>
