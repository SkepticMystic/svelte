<script>
	let { children, value = $bindable('bound'), ...rest } = $props();
</script>

<p>{JSON.stringify(rest)} {value} {@render children()}</p>
