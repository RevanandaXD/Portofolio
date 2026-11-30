<script lang="ts">
	import './layout.css';
	import Ascii from '#lib/components/Ascii.svelte';
	import favicon from '#lib/assets/favicon.svg';
	import Sidebar from '#lib/components/Sidebar.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Revananda Islami Pasha — Design Engineer &amp; Developer</title>
	<meta
		name="description"
		content="Portofolio pribadi bergaya Swiss Typographic dengan tema gelap."
	/>
</svelte:head>

<div class="min-h-screen bg-swiss-bg text-swiss-ink lg:grid lg:grid-cols-[280px_1fr]">
	<Ascii />
	<Sidebar />
	<div class="min-w-0">
		{@render children()}
	</div>
</div>
