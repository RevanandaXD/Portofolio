<script lang="ts">
	import './layout.css';

	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.ico';

	import Ascii from '#lib/components/Ascii.svelte';
	import Sidebar from '#lib/components/layout/Sidebar.svelte';
	import DevelopmentNotice from '#lib/components/DevelopmentNotice.svelte';
	import { inject } from '@vercel/analytics';
	import type { LayoutProps } from './$types';

	const site = 'https://revan.my.id';
	const title = 'Revananda Islami Pasha — Full-Stack Developer';
	const description =
		'Full-stack developer in Semarang, Indonesia building production-ready web apps and self-hosting them with Docker and Linux. See PresentMate, KanaOS, and JSONLive.';
	const image = `${site}/og-image.png`;

	const canonical = $derived(`${site}${page.url.pathname}`);
	const isErrorPage = $derived(page.status >= 400);

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Revananda Islami Pasha',
		url: site,
		jobTitle: 'Full-Stack Developer',
		address: { '@type': 'PostalAddress', addressLocality: 'Semarang', addressCountry: 'ID' },
		sameAs: [
			'https://github.com/RevanandaXD',
			'https://www.linkedin.com/in/revananda-islami-pasha-367422350',
			'https://www.instagram.com/revananda2006'
		]
	};

	let { children }: LayoutProps = $props();

	inject();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta name="theme-color" content="#0a0a0a" />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Revananda Islami Pasha" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />

	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`}
</svelte:head>

<div
	class="min-h-screen bg-swiss-bg text-swiss-ink {isErrorPage
		? ''
		: 'lg:grid lg:grid-cols-[280px_1fr]'}"
>
	<Ascii />
	<DevelopmentNotice />
	{#if !isErrorPage}
		<Sidebar />
	{/if}
	<div class="relative min-w-0 z-50">
		{@render children()}
	</div>
</div>
