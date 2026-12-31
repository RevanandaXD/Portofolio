<script lang="ts">
	import NewYear from './NewYear.svelte';
	import HappyBirthday from './HappyBirthday.svelte';
	import Ramadhan from './Ramadhan.svelte';
	import EidAlFitr from './EidAlFitr.svelte';
	import EidAdha from './EidAdha.svelte';

	const BIRTHDAY = { month: 10, day: 8 };
	const HIJRI_OFFSET = 0;

	let {
		date = new Date(),
		zIndex = 0,
		debug = undefined
	}: {
		date?: Date;
		zIndex?: number;
		debug?: 'newYear' | 'ramadhan' | 'eidAdha' | 'eidAlFitr' | 'happyBirthday';
	} = $props();

	const hijri = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
		month: 'numeric',
		day: 'numeric'
	});

	function Debugging(event: string) {
		switch (event) {
			case 'newYear':
				return NewYear;
			case 'ramadhan':
				return Ramadhan;
			case 'eidAdha':
				return EidAdha;
			case 'eidAlFitr':
				return EidAlFitr;
			case 'happyBirthday':
				return HappyBirthday;
			default:
				return null;
		}
	}

	function getEvent(now: Date) {
		const month = now.getMonth() + 1;
		const day = now.getDate();

		if (month === BIRTHDAY.month && day === BIRTHDAY.day) return HappyBirthday;
		if ((month === 12 && day > 29) || (month === 1 && day <= 7)) return NewYear;

		const shifted = new Date(now.getFullYear(), now.getMonth(), day - HIJRI_OFFSET, 12);
		const parts = hijri.formatToParts(shifted);
		const hm = Number(parts.find((p) => p.type === 'month')?.value);
		const hd = Number(parts.find((p) => p.type === 'day')?.value);

		if (hm === 9) return Ramadhan;
		if (hm === 10 && hd <= 7) return EidAlFitr;
		if (hm === 12 && hd >= 10 && hd <= 13) return EidAdha;
		return null;
	}

	let mounted = $state(false);
	$effect(() => {
		mounted = true;
	});

	const Scene = $derived(mounted ? (debug ? Debugging(debug) : getEvent(date)) : null);
</script>

{#if Scene}
	<Scene {zIndex} />
{/if}
