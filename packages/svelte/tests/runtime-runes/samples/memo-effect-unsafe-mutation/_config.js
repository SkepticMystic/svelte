import { test } from '../../test';

// the expression is evaluated in the effect rather than in a derived, but still must not write to state
export default test({
	error: 'state_unsafe_mutation'
});
