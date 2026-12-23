<script>
	import Child from './Child.svelte';

	function take_b() {
		const { b } = $$restProps;
		delete $$restProps.b;
		return b;
	}
</script>

<Child {...$$restProps} label={take_b()} />
