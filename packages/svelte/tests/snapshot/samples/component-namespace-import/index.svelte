<svelte:options runes />

<script>
	import * as Dialog from './dialog.js';
	import { Menu } from './menu.js';
</script>

<Dialog.Root>
	<Dialog.Title />
	<Menu.Root />
	<Dialog.nested.Title />
</Dialog.Root>
