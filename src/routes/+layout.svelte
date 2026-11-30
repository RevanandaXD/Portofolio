<script lang="ts">
	import './layout.css';
	import Ascii from '#lib/components/Ascii.svelte';
	import favicon from '#lib/assets/favicon.ico'
	import Sidebar from '#lib/components/ui/Sidebar.svelte';
	import DevelopmentNotice from '#lib/components/DevelopmentNotice.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Revananda Islami Pasha — Design Engineer &amp; Developer</title>
	<meta name="description" content="Personal portfolio in a dark Swiss Typographic style." />
</svelte:head>

<div class="min-h-screen bg-swiss-bg text-swiss-ink lg:grid lg:grid-cols-[280px_1fr]">
	<Ascii />
	<DevelopmentNotice />
	<Sidebar />
	<div class="min-w-0 z-10">
		{@render children()}
	</div>
</div>
