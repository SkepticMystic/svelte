<script>
	let { increment, incremented = increment(), count } = $props();
</script>

<p>{incremented} {count}</p>
