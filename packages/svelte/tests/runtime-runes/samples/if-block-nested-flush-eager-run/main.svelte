<script module>
	import { flushSync } from 'svelte';

	customElements.define(
		'flush-on-connect',
		class extends HTMLElement {
			connectedCallback() {
				flushSync();
			}
		}
	);
</script>

<script>
	let page = $state('start');
	let go = $state(false);
	let final = $state(false);

	$effect.pre(() => {
		if (final) page = 'one';
	});

	$effect(() => {
		if (go) page = 'one';
	});

	$effect(() => {
		if (go) {
			page = 'two';
			final = true;
		}
	});
</script>

<button onclick={() => (go = true)}>go</button>

{#if page === 'start'}
	<p>start</p>
{:else if page === 'one'}
	<flush-on-connect>one</flush-on-connect>
{:else}
	<p>two</p>
{/if}
