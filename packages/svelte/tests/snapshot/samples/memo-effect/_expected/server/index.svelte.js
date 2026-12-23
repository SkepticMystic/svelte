import * as $ from 'svelte/internal/server';
import { cx, format } from './utils.js';

export default function Memo_effect($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { value, active, children } = $$props;

		if (active) {
			$$renderer.push(`<!--[0--><p${$.attr_class($.clsx(cx('row', value)))}>`);
			children($$renderer);
			$$renderer.push(`<!----></p>`);
		} else {
			$$renderer.push('<!--[-1-->');
		}

		$$renderer.push(`<!--]--> `);

		if (active) {
			$$renderer.push(`<!--[0--><p>total: ${$.escape(format(value))}</p>`);
		} else {
			$$renderer.push('<!--[-1-->');
		}

		$$renderer.push(`<!--]--> `);

		if (active) {
			$$renderer.push(`<!--[0--><p${$.attr('title', value)}>${$.escape(format(value))}</p>`);
		} else {
			$$renderer.push('<!--[-1-->');
		}

		$$renderer.push(`<!--]--> `);

		if (active) {
			$$renderer.push(`<!--[0--><p>${$.escape(value)} ${$.escape(format(value))}</p>`);
		} else {
			$$renderer.push('<!--[-1-->');
		}

		$$renderer.push(`<!--]--> `);

		if (active) {
			$$renderer.push(`<!--[0--><p${$.attr_class($.clsx(cx('row', value)))}>${$.escape(format(value))}</p>`);
		} else {
			$$renderer.push('<!--[-1-->');
		}

		$$renderer.push(`<!--]-->`);
	});
}