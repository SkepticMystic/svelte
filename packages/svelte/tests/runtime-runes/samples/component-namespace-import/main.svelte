<script>
	import * as Parts from './parts.svelte.js';

	let show = $state(true);
	let item = $state();
	let missing = $state();
</script>

<ul>
	<Parts.Item text="a" bind:this={item} />
	<Parts.Null bind:this={missing} />
	<Parts.False />
	<Parts.Undefined />
	{#if show}
		<Parts.Null />
	{:else}
		<Parts.Item text="b" />
	{/if}
	<Parts.Item text="c" />
</ul>

<p>{!!item} {!!missing}</p>
<button onclick={() => (show = !show)}>toggle</button>
