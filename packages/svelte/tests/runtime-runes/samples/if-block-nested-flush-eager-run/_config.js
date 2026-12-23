import { flushSync } from 'svelte';
import { test } from '../../test';

// effects select 'one', then 'two', then 'one' again in the same batch, and inserting 'one'
// causes a nested flush. It must not commit the selection that was replaced
export default test({
	skip_async: true,
	mode: ['client'],

	test({ assert, target }) {
		flushSync(() => target.querySelector('button')?.click());

		assert.htmlEqual(
			target.innerHTML,
			'<button>go</button><flush-on-connect>one</flush-on-connect>'
		);
	}
});
