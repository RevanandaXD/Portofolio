<script lang="ts">
	import { Canvas } from '@threlte/core';
	import { World } from '@threlte/rapier';
	import Lanyard from './Lanyard.svelte';

	let {
		name,
		role,
		color,
		site,
		photo
	}: {
		name: string;
		role: string;
		color: string;
		site: string;
		photo?: string;
	} = $props();
</script>

<Canvas dpr={Math.min(window.devicePixelRatio, 1.5)}>
	<World gravity={[0, -40, 0]} framerate={60}>
		<Lanyard {name} {role} {color} {site} {photo} />
	</World>
</Canvas>
