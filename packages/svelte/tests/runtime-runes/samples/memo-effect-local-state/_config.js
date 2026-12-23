import { flushSync } from 'svelte';
import { test } from '../../test';

// an expression can write to state that it created, and does not depend on it
export default test({
	html: `<button>0</button><p>total 1</p><p class="n1"></p>`,

	test({ assert, target, logs }) {
		assert.deepEqual(logs, ['total', 'name']);

		flushSync(() => target.querySelector('button')?.click());

		assert.htmlEqual(target.innerHTML, `<button>1</button><p>total 2</p><p class="n2"></p>`);
		assert.deepEqual(logs, ['total', 'name', 'total', 'name']);
	}
});
