import 'svelte/internal/init-operations';
import 'svelte/internal/disclose-version';
import * as $ from 'svelte/internal/client';
import * as Dialog from './dialog.js';
import { Menu } from './menu.js';

var root = $.from_html(`<!> <!> <!>`, 1);

export default function Component_namespace_import($$anchor) {
	var fragment = $.comment();
	var node = $.first_child(fragment);

	$.static_component(node, () => Dialog.Root, ($$anchor, Dialog_Root) => {
		Dialog_Root($$anchor, {
			children: ($$anchor, $$slotProps) => {
				var fragment_1 = root();
				var node_1 = $.first_child(fragment_1);

				$.static_component(node_1, () => Dialog.Title, ($$anchor, Dialog_Title) => {
					Dialog_Title($$anchor, {});
				});

				var node_2 = $.sibling(node_1, 2);

				$.component(node_2, () => Menu.Root, ($$anchor, Menu_Root) => {
					Menu_Root($$anchor, {});
				});

				var node_3 = $.sibling(node_2, 2);

				$.component(node_3, () => Dialog.nested.Title, ($$anchor, Dialog_nested_Title) => {
					Dialog_nested_Title($$anchor, {});
				});

				$.append($$anchor, fragment_1);
			},
			$$slots: { default: true }
		});
	});

	$.append($$anchor, fragment);
}