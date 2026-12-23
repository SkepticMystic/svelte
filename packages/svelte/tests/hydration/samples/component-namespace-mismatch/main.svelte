<svelte:options runes />

<script>
	import * as Parts from './parts.svelte.js';
</script>

<ul>
	<Parts.ClientOnly />
	<li>between</li>
	<Parts.ServerOnly />
	<li>last</li>
</ul>
