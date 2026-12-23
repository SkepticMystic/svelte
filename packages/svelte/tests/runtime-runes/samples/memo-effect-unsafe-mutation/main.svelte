<script>
	let count = $state(0);

	function increment() {
		count += 1;
		return count;
	}
</script>

<p>{increment()}</p>
