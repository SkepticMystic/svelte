// @vitest-environment jsdom
import { expect, it, vi } from 'vitest';
import { flushSync } from '../../../../index-client.js';
import { effect_root } from '../../reactivity/effects.js';
import { set, state } from '../../reactivity/sources.js';
import { get } from '../../runtime.js';
import { init_operations } from '../operations.js';
import { attribute_effect, set_attribute } from './attributes.js';

init_operations();

const namespace = vi.spyOn(Element.prototype, 'namespaceURI', 'get');
const node_name = vi.spyOn(Node.prototype, 'nodeName', 'get');

it('does not inspect an element to set a string attribute', () => {
	const element = document.createElement('div');
	namespace.mockClear();
	node_name.mockClear();

	set_attribute(element, 'title', 'a');
	set_attribute(element, 'title', 'b');

	const reads = [namespace.mock.calls.length, node_name.mock.calls.length];
	expect(element.title).toBe('b');
	expect(reads).toEqual([0, 0]);
});

it('inspects an element once when spreading attributes, even if it already had one set', () => {
	const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	const value = state('0 0 1 1');
	set_attribute(svg, 'id', 'a');
	namespace.mockClear();

	const destroy = effect_root(() => {
		attribute_effect(svg, () => ({ viewBox: get(value), class: get(value) }));
	});
	flushSync();
	flushSync(() => set(value, '0 0 2 2'));

	const reads = namespace.mock.calls.length;
	expect(svg.getAttributeNames()).toEqual(['id', 'viewBox', 'class']);
	expect(svg.getAttribute('viewBox')).toBe('0 0 2 2');
	expect(reads).toBe(1);

	destroy();
});
