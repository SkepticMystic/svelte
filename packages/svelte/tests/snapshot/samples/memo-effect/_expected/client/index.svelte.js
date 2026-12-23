import 'svelte/internal/init-operations';
import 'svelte/internal/disclose-version';
import * as $ from 'svelte/internal/client';
import { cx, format } from './utils.js';

var root = $.from_html(`<p><!></p>`);
var root_1 = $.from_html(`<p> </p>`);
var root_2 = $.from_html(`<!> <!> <!> <!> <!>`, 1);

export default function Memo_effect($$anchor, $$props) {
	$.push($$props, true);

	var fragment = root_2();
	var node = $.first_child(fragment);

	{
		var consequent = ($$anchor) => {
			var p = root();
			var node_1 = $.child(p);

			$.snippet(node_1, () => $$props.children);
			$.reset(p);
			$.memo_effect(() => $.set_class(p, 1, $.clsx(cx('row', $$props.value))));
			$.append($$anchor, p);
		};

		$.if(node, ($$render) => {
			if ($$props.active) $$render(consequent);
		});
	}

	var node_2 = $.sibling(node, 2);

	{
		var consequent_1 = ($$anchor) => {
			var p_1 = root_1();
			var text = $.only_child(p_1);

			$.memo_effect(() => $.set_text(text, `total: ${format($$props.value) ?? ''}`));
			$.append($$anchor, p_1);
		};

		$.if(node_2, ($$render) => {
			if ($$props.active) $$render(consequent_1);
		});
	}

	var node_3 = $.sibling(node_2, 2);

	{
		var consequent_2 = ($$anchor) => {
			var p_2 = root_1();
			var text_1 = $.only_child(p_2, true);

			$.template_effect(
				($0) => {
					$.set_attribute(p_2, 'title', $$props.value);
					$.set_text(text_1, $0);
				},
				[() => format($$props.value)]
			);

			$.append($$anchor, p_2);
		};

		$.if(node_3, ($$render) => {
			if ($$props.active) $$render(consequent_2);
		});
	}

	var node_4 = $.sibling(node_3, 2);

	{
		var consequent_3 = ($$anchor) => {
			var p_3 = root_1();
			var text_2 = $.only_child(p_3);

			$.template_effect(($0) => $.set_text(text_2, `${$$props.value ?? ''} ${$0 ?? ''}`), [() => format($$props.value)]);
			$.append($$anchor, p_3);
		};

		$.if(node_4, ($$render) => {
			if ($$props.active) $$render(consequent_3);
		});
	}

	var node_5 = $.sibling(node_4, 2);

	{
		var consequent_4 = ($$anchor) => {
			var p_4 = root_1();
			var text_3 = $.only_child(p_4, true);

			$.template_effect(
				($0, $1) => {
					$.set_class(p_4, 1, $0);
					$.set_text(text_3, $1);
				},
				[
					() => $.clsx(cx('row', $$props.value)),
					() => format($$props.value)
				]
			);

			$.append($$anchor, p_4);
		};

		$.if(node_5, ($$render) => {
			if ($$props.active) $$render(consequent_4);
		});
	}

	$.append($$anchor, fragment);
	$.pop();
}