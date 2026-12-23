<script>
	let { first = 'fallback', second = 'fallback' } = $props();
</script>

<button onclick={() => console.log(first)}>{second}</button>
