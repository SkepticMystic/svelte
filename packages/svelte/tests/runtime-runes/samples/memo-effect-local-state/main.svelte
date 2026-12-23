<script>
	let count = $state(0);

	class Counter {
		value = $state(0);
	}

	function run(label) {
		console.log(label);
		const counter = new Counter();
		counter.value += 1;
		counter.value += count;
		return counter.value;
	}
</script>

<button onclick={() => count++}>{count}</button>

{#if true}
	<p>total {run('total')}</p>
{/if}

{#if true}
	<p class="n{run('name')}"></p>
{/if}
