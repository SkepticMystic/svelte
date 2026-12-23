<script>
	import Middle from './Middle.svelte';

	let value = $state();
</script>

<Middle a="outer" b="outer" bind:value>{value}</Middle>
<Middle>{value}</Middle>
