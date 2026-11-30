<script lang="ts">
  import { aboutMe } from "#lib/data/config.ts";

  const time = new Date().getFullYear()
</script>

<footer
		class="mt-20 flex flex-col justify-between gap-2 border-t border-swiss-border pt-6 text-xs text-swiss-muted sm:flex-row"
	>
		<span>&copy; {time} {aboutMe.name}</span>
		<span>{aboutMe.city}, {aboutMe.country}</span>
	</footer>