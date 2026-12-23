import { test } from '../../test';

// props with a fallback are evaluated in order when the component is created,
// even if they are not used until later
export default test({
	html: '<button>second 2</button>',

	test({ assert, target, logs }) {
		target.querySelector('button')?.click();
		assert.deepEqual(logs, ['first 1']);
	}
});
