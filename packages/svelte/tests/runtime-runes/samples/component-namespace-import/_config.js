import { flushSync } from 'svelte';
import { test } from '../../test';

const html = (/** @type {string} */ items) =>
	`<ul>${items}</ul><p>true false</p><button>toggle</button>`;

// falsy exports of a namespace render nothing, and leave the content around them alone
export default test({
	test({ assert, target }) {
		const button = target.querySelector('button');

		assert.htmlEqual(target.innerHTML, html('<li>a</li><li>c</li>'));

		flushSync(() => button?.click());
		assert.htmlEqual(target.innerHTML, html('<li>a</li><li>b</li><li>c</li>'));

		flushSync(() => button?.click());
		assert.htmlEqual(target.innerHTML, html('<li>a</li><li>c</li>'));
	}
});
