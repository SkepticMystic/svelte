<script>
	import { cx, format } from './utils.js';

	let { value, active, children } = $props();
</script>

<!-- the call is the only input: evaluated in the effect -->
{#if active}
	<p class={cx('row', value)}>{@render children()}</p>
{/if}

{#if active}
	<p>total: {format(value)}</p>
{/if}

<!-- other inputs would evaluate the call again: memoized -->
{#if active}
	<p title={value}>{format(value)}</p>
{/if}

{#if active}
	<p>{value} {format(value)}</p>
{/if}

{#if active}
	<p class={cx('row', value)}>{format(value)}</p>
{/if}
