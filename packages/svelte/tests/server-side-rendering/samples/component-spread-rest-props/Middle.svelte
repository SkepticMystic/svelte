<script>
	import Child from './Child.svelte';

	let { children, value = $bindable(), ...rest } = $props();
</script>

<!-- later props win, whether they come from the spread or not -->
<Child a="before" {...rest} b="after" bind:value>{@render children()}</Child>
