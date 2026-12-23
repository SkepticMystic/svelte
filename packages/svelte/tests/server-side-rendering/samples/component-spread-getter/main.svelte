<script>
	import Child from './Child.svelte';

	let props = $props();
	let count = 0;

	// a reassigned rest prop can contain getters, which must not be read before the child reads them
	props = {
		get count() {
			return count;
		}
	};
</script>

<Child {...props} increment={() => ++count} />
