<script>
	import Child from './Child.svelte';

	let next = 0;
	const id = (name) => `${name} ${++next}`;
</script>

<Child first={id('first')} second={id('second')} />
